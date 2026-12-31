// Lookup dictionary of the most recent payload for an event type that is queued up to log
// when a debouncing period has passed.
let debouncedPayloads = {};

// Lookup dictionary of the last time an event of a given type was logged. Only filled
// for events that are debounced.
let lastEventTimes = {};

/**
 * To debounce an event (i.e., only log it every so often), set 'debounce' to a number of
 * milliseconds to wait before logging an event of that type. Once the wait period expires,
 * the last event of that type will be logged.
 *
 * Note: debouncing functionality was first implemented in the ScholarPhi project at
 * https://github.com/allenai/scholarphi/blob/main/ui/src/logging.ts. The project is released
 * under an Apache 2.0 license.
 * 
 * If 'data' is a function, this function will be called to produce the data to be logged.
 * This may be useful when using 'debounce' to ensure that data that is expensive to compute
 * will only be computed when the debounce waiting time has passed.
 */
function logEvent(eventName, data, debounce) {
    if (paperName === "dynamic") return;
    if (loggingEnabled === false) return;

    const clientTime = new Date();
    const clientTimestamp = clientTime.toISOString();
    const clientUrl = window.location.href;
    const payload = { data: data, event: eventName, clientTimestamp, clientUrl };

    // If debouncing was requested...
    if (eventName !== undefined && debounce !== undefined && debounce > 0) {

        function _logDebouncedEvent(payload) {
            // Helper function. When logging a debounced event, make sure to save when
            // the last event happened, and to clear out the history for the event type.
            debouncedPayloads[eventName] = undefined;
            lastEventTimes[eventName] = new Date(payload.clientTimestamp);
            doLog(payload);
        }

        // If enough time has passed since the last event of this kind, log it.
        let lastEventTime = lastEventTimes[eventName];
        if (lastEventTime === undefined) {  // Event has not occurred before
            _logDebouncedEvent(payload);
            return;
        }
        const timePassed = clientTime.getTime() - lastEventTime.getTime();
        if (timePassed >= debounce) {  // Event happened long enough ago to report again.
            _logDebouncedEvent(payload);
            return;
        }

        // Otherwise, set a delay to measure the amount of time until the debouncing
        // delay ends. After that delay, upload only the most recent log data for the event.
        if (debouncedPayloads[eventName] === undefined) {
            setTimeout(() => {
                _logDebouncedEvent(payload);
            }, debounce - timePassed);
        }
        return;
    }

    // For non-debounced events, just log it.
    doLog(payload);
}


function doLog(data) {
    // If "data" was a function rather than a value, produce the value.
    if (data.data !== undefined && typeof data.data === "function") {
        data.data = data.data();
    }

    console.log("Logging event", data.event, data.data, data.clientTimestamp);
    let stringified;
    try {
        stringified = JSON.stringify(data);
    } catch (error) {
        console.log("Error serializing data. It will not be logged.", data, error);
        return;
    }
    $.ajax({
        type: "POST",
        url: "/log",
        contentType: "application/json",
        data: stringified,
    });
}


function getDocumentMap() {
    // Get scroll and viewport information for the main document container.
    const mainContainer = document.querySelector("main");
    let data = {
        "container": getContainerScrollCoordinates(mainContainer)
    };

    // Get the widths, heights, and relative positions of the figures on the screen.
    let figureInfo = [];
    for (const figure of document.querySelectorAll("figure svg")) {
        if (!figure.id.endsWith("-bidirectional-svg")) {
            continue;
        }
        const figureId = figure.id.match(/(\d+)-bidirectional-svg/)[1];
        figureInfo.push({ figureId, location: getElementCoordinates(figure) });
    }
    data.figureInfo = figureInfo;

    // Get the ribbon dimensions so we can compute which parts of the figures
    // are occluded by the ribbon.
    const ribbon = document.querySelector("#top-ribbon");
    data.ribbon = {
        width: ribbon.clientWidth,
        height: ribbon.clientHeight,
        // Assume that we don't have to log ribbon position because it is at the very top.
    }

    return data;
}


function getContainerScrollCoordinates(element) {
    return {
        scrollLeft: element.scrollLeft,
        scrollTop: element.scrollTop,
        scrollWidth: element.scrollWidth,
        scrollHeight: element.scrollHeight,
        clientWidth: element.clientWidth,
        clientHeight: element.clientHeight,
    };
}


function getElementCoordinates(element) {
    return element.getBoundingClientRect();
}


function setUpFigures(data, condition) {
    for (const figureBaseId of figureBaseIds) {
        setUpFigure(figureBaseId, data[figureBaseId], condition, data.walkthroughsEnabled, data.baseline);
    }
}


function setUpFigure(figureBaseId, figureInfo, condition, walkthroughsEnabled, baseline) {
    const settings = {
        "addMasks": false,
        "flashPoints": true,
        "panZoom": false,
        "showPoints": true,
        "walkthrough": walkthroughsEnabled,
        "baseline": baseline,
    };
    let figureElement;
    let figureElementId;

    switch (condition) {
        case "mini":
            settings["flashPoints"] = false;
            settings["panZoom"] = true;
            settings["walkthrough"] = false;
            figureElementId = `${figureBaseId}-mini`;
            figureElement = getMiniFigureElement(figureBaseId);
            const sidePanel = document.querySelector("#side-panel");
            sidePanel.firstChild.appendChild(figureElement);
            break;
        default: // Meta data
            settings["addLabelArea"] = true;
            settings["addPopout"] = true;
            numSegments[figureBaseId] = figureInfo.num_segments;
            linkingDisplay[figureBaseId] = figureInfo.linking_display;
            figureElementId = `${figureBaseId}-bidirectional`;
            figureElement = getLinkedFigureElement(figureBaseId);
    }

    createNewLinkedFigure(figureElement, figureElementId, figureBaseId, figureInfo, settings);
}


function getMiniFigureElement(figureBaseId) {
    const miniFig = document.createElement("figure");
    miniFig.id = `${figureBaseId}-mini`;
    miniFig.classList.add("hidden", "mini");

    return miniFig;
}


function getLinkedFigureElement(figureBaseId) {
    const figureElement = document.getElementById(figureBaseId);
    figureElement.id = `${figureBaseId}-bidirectional`;
    figureElement.classList.add("interactive");
    figureElement.querySelector("img").classList.add("hidden");

    return figureElement
}


function addFigureButtonArea(figureElement, figureElementId) {
    const buttonArea = document.createElement("div");
    buttonArea.id = `${figureElementId}-figure-buttons`;
    buttonArea.classList.add("passage-toggle");
    figureElement.append(buttonArea);
}


function createFigureButtonArea(figureElementId) {
    const buttonArea = document.createElement("span");
    buttonArea.id = `${figureElementId}-figure-buttons`;
    buttonArea.classList.add("passage-toggle");

    return buttonArea;
}


function createSVGContainer(figureBaseId, figureElementId, figureInfo, showPoints = true) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.id = `${figureElementId}-svg`;
    svg.classList.add("bidirectional");
    svg.setAttribute("data-child-index", 0);
    svg.setAttribute("data-figure-base-id", figureBaseId);
    svg.setAttribute("viewBox", `0 0 ${figureInfo.width} ${figureInfo.height}`);
    svg.setAttribute("background", `url(${figureInfo.path})`);
    svg.setAttribute("background-size", "cover");
    svg.setAttribute("height", figureInfo.height);
    svg.setAttribute("width", figureInfo.width);

    if (showPoints) {
        const linkingButton = document.getElementById("linking-activate");
        svg.onmouseover = function () {
            if (linkingButton.classList.contains("activated")) {
                svg.classList.add("currently-visible");
            }
        }
        svg.onmouseout = function () {
            if (linkingButton.classList.contains("activated")) {
                svg.classList.remove("currently-visible");
            }
        }
    }

    const svgContainer = document.createElement("div");
    svgContainer.classList.add("svg-container");
    svgContainer.appendChild(svg);

    return svgContainer;
}


function setUpPanZoom(svgContainer, mask, image, overlay, enable = false) {
    const panZoomGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const svg = svgContainer.querySelector("svg");
    svg.appendChild(panZoomGroup);
    panZoomGroup.classList.add("pan-zoom-group");
    if (enable) panZoomGroup.classList.add("active");
    panZoomGroup.appendChild(mask);
    panZoomGroup.appendChild(image);
    panZoomGroup.appendChild(overlay);

    function getPanZoom() {
        return {
            scale: panZoomGroup.dataset.scale ? parseFloat(panZoomGroup.dataset.scale) : 1,
            translateX: panZoomGroup.dataset.translateX ? parseFloat(panZoomGroup.dataset.translateX) : 0,
            translateY: panZoomGroup.dataset.translateY ? parseFloat(panZoomGroup.dataset.translateY) : 0
        };
    }

    function updatePanZoom(panZoom) {
        panZoomGroup.setAttribute("transform", `scale(${panZoom.scale}) translate(${panZoom.translateX},${panZoom.translateY})`);
        panZoomGroup.dataset.scale = panZoom.scale;
        panZoomGroup.dataset.translateX = panZoom.translateX;
        panZoomGroup.dataset.translateY = panZoom.translateY;
        svg.classList.add("panned-or-zoomed");
    }

    // XXX(andrewhead): This whole chunk of code was generated by Copilot and then edited.
    // Zoom in and out by scrolling the mouse.
    if (enable) {
        svg.addEventListener("wheel", function (event) {
            if (dragged) return;
            event.preventDefault();
            logEvent("zoom-mini", { "svgId": svg.id });
            const panZoom = getPanZoom();
            panZoom.scale = panZoom.scale + (event.deltaY * 0.0005);
            // Translate in the direction of the mouse.
            const rect = svg.getBoundingClientRect();
            const dx = (event.clientX - rect.left) / panZoom.scale;
            const dy = (event.clientY - rect.top) / panZoom.scale;
            panZoom.translateX -= dx * (event.deltaY * 0.0005);
            panZoom.translateY -= dy * (event.deltaY * 0.0005);
            updatePanZoom(panZoom);
        });
        // Move the figure up, down, left, and right by clicking and dragging.
        svg.addEventListener("mousedown", function (event) {
            if (dragged) return;
            event.preventDefault();
            const startCoords = { x: event.clientX, y: event.clientY };
            const panZoom = getPanZoom();
            const startScale = panZoom.scale;
            const startTranslateX = panZoom.translateX;
            const startTranslateY = panZoom.translateY;

            const moveHandler = function (event) {
                logEvent("pan-mini", { "svgId": svg.id });
                const dx = event.clientX - startCoords.x;
                const dy = event.clientY - startCoords.y;
                const newTranslateX = startTranslateX + dx / startScale;
                const newTranslateY = startTranslateY + dy / startScale;
                updatePanZoom({ scale: startScale, translateX: newTranslateX, translateY: newTranslateY });
            };

            const endHandler = function () {
                document.removeEventListener("mousemove", moveHandler);
                document.removeEventListener("mouseup", endHandler);
            };

            document.addEventListener("mousemove", moveHandler);
            document.addEventListener("mouseup", endHandler);
        });
    }
}

function createImage(figureBaseId, figureElementId, figureInfo) {
    const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
    image.id = `${figureElementId}-image`;
    image.setAttribute("data-figure-base-id", figureBaseId);
    image.setAttribute("href", figureInfo.path);

    return image
}


function createMasks(figureBaseId, figureElementId, figureInfo) {
    // Mask element
    const mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
    mask.id = `${figureElementId}-mask`;
    mask.setAttribute("x", "0");
    mask.setAttribute("y", "0");
    mask.setAttribute("data-figure-base-id", figureBaseId);
    mask.setAttribute("width", figureInfo.width);
    mask.setAttribute("height", figureInfo.height);

    // Full mask
    const fullMask = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    fullMask.id = `${figureElementId}-mask-full`;
    fullMask.setAttribute("height", "100%");
    fullMask.setAttribute("width", "100%");
    fullMask.setAttribute("fill", "white");
    fullMask.setAttribute("data-figure-base-id", figureBaseId);
    mask.appendChild(fullMask);

    return mask;
}


function createOverlayMask(figureBaseId, figureElementId) {
    const overlayMask = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    overlayMask.id = `${figureElementId}-mask-overlay`;
    overlayMask.setAttribute("height", "100%");
    overlayMask.setAttribute("width", "100%");
    overlayMask.setAttribute("fill", "white");
    overlayMask.setAttribute("opacity", "0");
    overlayMask.setAttribute("mask", `url(#${figureElementId}-mask)`);
    overlayMask.setAttribute("data-figure-base-id", figureBaseId);

    return overlayMask
}


function createWalkthroughCaption(figureElementId) {
    const walkthroughCaption = document.createElement("figcaption");
    walkthroughCaption.id = `${figureElementId}-walkthrough-caption`;
    walkthroughCaption.classList.add("hidden");
    walkthroughCaption.classList.add("walkthrough");
    walkthroughCaption.setAttribute("data-idx", 0);

    return walkthroughCaption;
}


function createNewLinkedFigure(figureElement, figureElementId, figureBaseId, figureInfo, settings = {}) {
    const svgContainer = createSVGContainer(figureBaseId, figureElementId, figureInfo, settings.showPoints);
    figureElement.appendChild(svgContainer);

    const buttonArea = createFigureButtonArea(figureElementId);

    const mask = createMasks(figureBaseId, figureElementId, figureInfo);
    const image = createImage(figureBaseId, figureElementId, figureInfo);
    const overlayMask = createOverlayMask(figureBaseId, figureElementId);
    setUpPanZoom(svgContainer, mask, image, overlayMask, settings.panZoom);

    const caption = figureElement.querySelector("figcaption");
    if (caption) figureElement.appendChild(caption);

    if (!settings.baseline && settings.addPopout) {
        const popoutButton = document.createElement("button");
        popoutButton.id = `${figureElementId}-popout-button`;
        popoutButton.classList.add("activate", "popout-button");

        const popoutIcon = document.createElement("img");
        popoutIcon.src = "static/resources/icons/popout.png";
        popoutIcon.classList.add("icon-button");
        popoutButton.appendChild(popoutIcon);

        const popoutLabel = document.createElement("span");
        popoutLabel.textContent = "Pop Out";
        popoutButton.appendChild(popoutLabel);

        popoutButton.addEventListener("click", function () {
            logEvent("activate-popout", { "figureId": figureElement.id });
            const popoutContainer = document.querySelector("#popout-container");
            popoutContainer.classList.remove("hidden");
            updatePopout(figureBaseId);
        });

        buttonArea.appendChild(popoutButton);
        caption.appendChild(buttonArea);
    }

    if (!settings.baseline && settings.walkthrough) {
        caption.appendChild(buttonArea);

        const walkthroughCaption = createWalkthroughCaption(figureElementId);
        addWalkthroughButtons(figureElement, figureBaseId, figureElementId, figureInfo.walkthrough);
        figureElement.appendChild(caption);
        figureElement.appendChild(walkthroughCaption);
    }

    if (settings.addLabelArea) {
        const labelArea = document.createElement("figcaption");
        labelArea.id = `${figureElement.id}-label`;
        labelArea.classList.add("label-area", "hidden");
        labelArea.textContent = "test";
        figureElement.querySelector("figcaption.bidirectional").before(labelArea);
    }


}


function showPoint(pointId, classes = []) {
    const point = document.getElementById(pointId);
    if (point) {
        point.classList.add("currently-visible", "active");
        for (const c of classes) {
            point.classList.add(c);
        }
    }
}


function showPoints(pointIds) {
    for (const pointId of pointIds) {
        showPoint(pointId);
    }
}


function addWalkthroughButtons(figureElement, figureBaseId, figureElementId, walkthroughData) {
    const button = document.createElement("button");
    button.id = `${figureElementId}-walkthrough-button`;
    button.classList.add("activate", "walkthrough-button");

    const icon = document.createElement("img");
    icon.src = "static/resources/icons/walkthrough3-light.png";
    icon.classList.add("icon-button");
    button.appendChild(icon);

    const label = document.createElement("span");
    label.textContent = "Figure Scan";
    button.appendChild(label);

    button.addEventListener("click", function () {
        if (figureElement.getAttribute("data-walkthrough") === "active") {
            deactivateWalkthrough(figureElement);
        }
        else {
            logEvent("activate-walkthrough", { "figureId": figureElement.id });
            activateWalkthrough(figureElement, walkthroughData);
        }
    });
    button.setAttribute("data-start", "true");

    const prevButton = document.createElement("button");
    prevButton.id = `${figureElementId}-walkthrough-button-prev`;
    prevButton.classList.add("hidden");
    prevButton.classList.add("walkthrough-button", "walkthrough-nav");

    const prevIcon = document.createElement("img");
    prevIcon.src = "static/resources/icons/left5.png";
    prevIcon.classList.add("icon-button");
    prevIcon.style.margin = 0;
    prevButton.appendChild(prevIcon);

    prevButton.addEventListener("click", function () {
        changeWalkthroughStep(figureElement, walkthroughData, false);
    });

    const nextButton = document.createElement("button");
    nextButton.id = `${figureElementId}-walkthrough-button-next`;
    nextButton.classList.add("hidden");
    nextButton.classList.add("walkthrough-button", "walkthrough-nav");

    const nextIcon = document.createElement("img");
    nextIcon.src = "static/resources/icons/right5.png";
    nextIcon.classList.add("icon-button");
    nextIcon.style.margin = 0;
    nextButton.appendChild(nextIcon);

    nextButton.addEventListener("click", function () {
        changeWalkthroughStep(figureElement, walkthroughData, true);
    });

    const toggleArea = figureElement.querySelector(`#${figureElementId}-figure-buttons`);
    toggleArea.appendChild(button);
    toggleArea.appendChild(prevButton);
    toggleArea.appendChild(nextButton);
}


function activateWalkthrough(figureElement, walkthroughData) {
    exitSidePanel(true);
    const linkingButton = document.getElementById("linking-activate");
    if (linkingButton.classList.contains("activated")) deactivateBidirectional();

    figureElement.setAttribute("data-walkthrough", "active");
    const walkthroughCaption = figureElement.querySelector("figcaption.walkthrough");
    walkthroughCaption.classList.add("current-walkthrough");
    walkthroughCaption.classList.remove("hidden");

    for (const button of figureElement.querySelectorAll("button.walkthrough-nav")) {
        button.classList.remove("hidden");
    }

    figureElement.querySelector("button.walkthrough-button.activate").classList.add("activated");

    figureElement.setAttribute("data-walkthrough-step", -1);
    changeWalkthroughStep(figureElement, walkthroughData, true);
}


function deactivateWalkthrough(figureElement) {
    exitSidePanel(true);
    figureElement.setAttribute("data-walkthrough", "");
    const walkthroughCaption = figureElement.querySelector("figcaption.walkthrough");
    walkthroughCaption.classList.add("hidden");
    walkthroughCaption.classList.remove("current-walkthrough");

    for (const button of figureElement.querySelectorAll("button.walkthrough-nav")) {
        button.classList.add("hidden");
    }
    for (const point of figureElement.querySelectorAll(".point-g")) {
        point.classList.remove("currently-visible", "active", "selected", "linked", "current-walkthrough");
    }

    const mirrorFigure = document.getElementById(figureElement.id.replace("bidirectional", "mini"));
    for (const point of mirrorFigure.querySelectorAll(".point-g")) {
        point.classList.remove("currently-visible", "active", "selected", "linked", "current-walkthrough");
    }

    for (const phrase of document.querySelectorAll(".phrase.active.selected")) {
        phrase.classList.remove("active", "selected");
    }

    figureElement.querySelector("button.walkthrough-button.activate").classList.remove("activated");
    figureElement.querySelector("figcaption.label-area").classList.add("hidden");
}


function changeWalkthroughStep(figureElement, walkthroughData, next = true) {
    let step = parseInt(figureElement.getAttribute("data-walkthrough-step"));
    if (next) step = step + 1;
    else step = step - 1;

    while (selectedPoints.length) {
        selectedPoints.pop().classList.remove("active", "currently-visible", "selected", "current-walkthrough");
    }

    const figureBaseId = figureElement.id.split("-")[0];
    const walkthroughLength = Object.entries(paperData[figureBaseId]["entity2points"]).length;

    if (step >= walkthroughLength) {
        step = 0;
    } else if (step < 0) {
        step = walkthroughLength - 1;
    }
    logEvent("change-scan", { "figureId": figureElement.id, "newStep": step, "next": next });

    figureElement.setAttribute("data-walkthrough-step", step);

    if (walkthroughLength === 0) return;
    const [entity, _] = Object.entries(paperData[figureBaseId]["entity2points"])[step];
    figureElement.querySelector("figcaption.walkthrough").textContent = walkthroughData[entity];

    const label = figureElement.querySelector(`#${figureBaseId}-bidirectional-label`);
    label.textContent = entity;
    label.classList.remove("hidden");

    for (const point of figureElement.querySelectorAll(".point-g")) {
        point.classList.remove("currently-visible", "active", "selected", "current-walkthrough");
    }
    const mirrorFigure = document.getElementById(`${figureBaseId}-mini`);
    for (const point of mirrorFigure.querySelectorAll(".point-g")) {
        point.classList.remove("currently-visible", "active", "selected", "current-walkthrough");
    }

    const directIds = [];
    const evidenceIds = [];
    for (const coords of paperData[figureBaseId]["entity2points"][entity]["coordinates"]) {
        const pointId = `${figureBaseId}-bidirectional-point-${entity}-${coords[0]}-${coords[1]}`;
        showPoint(pointId, ["current-walkthrough", "selected"]);
        showPoint(pointId.replace("bidirectional", "mini"), ["current-walkthrough", "selected"]);
        const point = document.getElementById(pointId);
        if (point) {
            let ids = point.getAttribute("data-phrase-ids");
            if (ids) directIds.push(...ids.split(" "));
            ids = point.getAttribute("data-evidence-ids");
            if (ids) evidenceIds.push(...ids.split(" "));
        }
    }

    activeElement = figureElement;
    openSidePanel();

    const sidePanel = document.querySelector("#side-panel");
    if (!sidePanel.classList.contains("hidden")) {
        while (sidePanel.firstChild.children.length > sidePanelLength) {
            sidePanel.firstChild.removeChild(sidePanel.firstChild.lastChild);
        }
        createSidePanelContent(directIds, evidenceIds, figureElement.id.split("-")[0], entity);
    }
}


function setUpVisualIndex() {
    const visualIndex = document.createElement("div");
    visualIndex.id = "visual-index";
    visualIndex.classList.add("large-panel");
    const main = document.querySelector("main");
    let count = 1;

    for (const figure of main.querySelectorAll("figure")) {
        const indexFig = figure.cloneNode();
        indexFig.id = `${figure.id}-index`;
        indexFig.classList.add("panel-segment");

        const img = figure.querySelector("img").cloneNode();
        img.classList.remove("hidden");
        img.style.marginTop = "0";
        indexFig.appendChild(img);

        indexFig.onclick = function () {
            logEvent("click-index", { "figureId": indexFig.id });
            figure.scrollIntoView({ behavior: "smooth", block: "center" });
        };

        const label = document.createElement("p");
        label.classList.add("tip");
        label.textContent = `${count++}`;
        img.before(label);

        visualIndex.appendChild(indexFig);
    }

    const sidePanel = document.querySelector("#side-panel");
    sidePanel.after(visualIndex);
}


function setUpTopRibbon(linksEnabled) {
    const ribbon = document.createElement("div");
    ribbon.id = "top-ribbon";
    ribbon.classList.add("ribbon");
    const mainElement = document.querySelector("main");
    mainElement.before(ribbon);

    const paperContent = document.createElement("div");
    paperContent.id = "paper-content";
    paperContent.appendChild(mainElement);
    ribbon.after(paperContent);

    addLinkingButton(ribbon, linksEnabled);
    if (linksEnabled) addClearButton(ribbon);
    if (linksEnabled) addResetZoom(ribbon);
}


function addClearButton(ribbon) {
    const button = document.createElement("button");
    button.id = "reset-button";
    button.classList.add("activate");

    const icon = document.createElement("img");
    icon.src = "static/resources/icons/clear.png";
    icon.classList.add("icon-button");
    button.appendChild(icon);

    const label = document.createElement("span");
    label.textContent = "Clear Selection";

    button.appendChild(label);

    button.addEventListener("click", function () {
        for (const element of document.querySelectorAll(".selected:not(.current-walkthrough)")) {
            element.classList.remove("selected");
        }
        for (const element of document.querySelectorAll(".active:not(.current-walkthrough)")) {
            element.classList.remove("active");
        }
        for (const element of document.querySelectorAll(".linked")) {
            element.classList.remove("linked");
        }
        for (const element of document.querySelectorAll("figcaption.walkthrough:not(.current-walkthrough)")) {
            element.classList.add("hidden");
        }
        for (const element of document.querySelectorAll(".flash")) {
            element.classList.remove("flash");
        }
        exitSidePanel(true);
    });

    ribbon.appendChild(button);
}


function addLinkingButton(ribbon, linksEnabled) {
    const button = document.createElement("button");
    button.id = "linking-activate";
    button.classList.add("bidirectional", "activate");
    button.addEventListener("click", function () {
        toggleBidirectional();
    });

    if (linksEnabled) {
        const icon = document.createElement("img");
        icon.src = "static/resources/icons/circle.png";
        icon.classList.add("icon-button");
        button.appendChild(icon);
        while (selectedPoints.length) {
            selectedPoints.pop().classList.remove("active", "currently-visible", "selected");
        }
        const label = document.createElement("span");
        label.textContent = "Show Links";
        button.appendChild(label);
    }
    else {
        button.classList.add("hidden");
    }

    ribbon.appendChild(button);
}


function addResetZoom(ribbon) {
    const resetZoom = document.createElement("button");
    resetZoom.id = "reset-zoom";
    resetZoom.classList.add("activate");

    const resetZoomIcon = document.createElement("img");
    resetZoomIcon.src = "static/resources/icons/clear.png";
    resetZoomIcon.classList.add("icon-button");
    resetZoom.appendChild(resetZoomIcon);

    const label = document.createElement("span");
    label.textContent = "Reset Zoom";
    resetZoom.appendChild(label);

    resetZoom.addEventListener("click", function () {
        if (activeMiniFig) {
            const svg = activeMiniFig.querySelector("svg");
            const vbh = svg.getAttribute("height");
            const vbw = svg.getAttribute("width");
            svg.setAttribute("viewBox", `0 0 ${vbw} ${vbh}`);
        }
        for (const figureBaseId of figureBaseIds) {
            const figure = document.getElementById(`${figureBaseId}-mini`);
            const svg = figure.querySelector("svg");
            svg.classList.remove("panned-or-zoomed");
            let panZoomGroup = svg.querySelector(".pan-zoom-group");
            panZoomGroup.setAttribute("transform", "translate(0, 0)");
        }
    });

    ribbon.appendChild(resetZoom);
}


function deactivateHyperlinks() {
    for (const hyperlink of document.querySelectorAll("a")) {
        hyperlink.classList.add("deactivated");
    }
}


function toggleBidirectional() {
    const button = document.getElementById("linking-activate");

    if (button.classList.contains("activated")) {
        deactivateBidirectional();
    }
    else {
        logEvent("activate-linking", {})
        activateBidirectional();
    }
}


function setUpWalkthroughs(data) {
    for (const figureBaseId of figureBaseIds) {
        const walkthroughData = data[figureBaseId]["walkthrough"];
        if (walkthroughData) {
            setUpWalkthrough(figureBaseId, walkthroughData);
        }
    }
}


function setUpWalkthrough(figureBaseId, walkthroughData) {
    for (const [entity, entityData] of Object.entries(paperData[figureBaseId]["entity2points"])) {
        for (const coords of entityData["coordinates"]) {
            for (const version of ["bidirectional", "mini"]) {
                const pointId = `${figureBaseId}-${version}-point-${entity}-${coords[0]}-${coords[1]}`;
                const point = document.getElementById(pointId);
                if (!point) continue;
                point.classList.add("walkthrough-point");
                point.classList.remove("hidden");
                point.setAttribute("data-evidence-ids", entityData["evidence"].join(" "));
                point.querySelector("circle").classList.add("walkthrough-point");
                point.setAttribute("data-walkthrough-text", walkthroughData[entity]);
            }
        }
    }
}


function getHighlightedParentContent(phraseId, addScroll = false) {
    let phrase = document.getElementById(phraseId);
    if (!phrase) phrase = document.querySelector(`.${phraseId}`);
    if (!phrase) return [null, null];

    let parent = phrase.closest("figcaption, p");
    let parentClone;

    if (parent.classList.contains("in-side-panel")) {
        parentClone = activeParentClones[activeParents.indexOf(parent)];
        parentClone.setAttribute("data-new-passage", "");
    }
    else {
        parent.classList.add("in-side-panel");
        parentClone = parent.cloneNode(true);
        parentClone.id = `passage-clone-${parent.id}`;
        parentClone.setAttribute("data-original-id", parent.id);
        parentClone.setAttribute("data-new-passage", "true");
        parentClone.classList.add("result");
        activeParentClones.push(parentClone);
        activeParents.push(parent);

        if (parentClone.lastChild.nodeType === Node.TEXT_NODE) {
            const textSpan = document.createElement("span");
            textSpan.classList.add("result-sentence");
            textSpan.textContent = parentClone.lastChild.textContent;
            parentClone.replaceChild(textSpan, parentClone.lastChild);
        }

        parentClone.lastChild.setAttribute("data-last", "true");

        if (parentClone.nodeName === "FIGCAPTION") parentClone.lastChild.remove();

        for (const child of parentClone.childNodes) {
            if (child.nodeType === Node.TEXT_NODE) {
                const textSpan = document.createElement("span");
                if (child.textContent !== " ") textSpan.classList.add("result-sentence");
                textSpan.textContent = child.textContent;
                parentClone.replaceChild(textSpan, child);
            }
            else if (child.tagName === "STRONG" || child.tagName === "EM") {
                for (const grandChild of child.childNodes) {
                    if (grandChild.nodeType === Node.TEXT_NODE) {
                        const textSpan = document.createElement("span");
                        textSpan.classList.add("result-sentence");
                        textSpan.textContent = grandChild.textContent;
                        child.replaceChild(textSpan, grandChild);
                    }
                    else {
                        grandChild.classList.add("result-sentence");
                    }
                }
            }
            else {
                child.classList.add("result-sentence");
            }
        }

        const dotDotDot = document.createElement("span");
        dotDotDot.textContent = " ... ";
        dotDotDot.classList.add("dotdotdot");
        parentClone.appendChild(dotDotDot);
    }

    for (const phraseClone of parentClone.querySelectorAll(".phrase:not(.in-side-panel)")) {
        phraseClone.classList.remove("selected", "active", "highlight", "visible");
        phraseClone.setAttribute("data-original-id", phraseClone.id);
        phraseClone.addEventListener("mouseover", function () {
            phraseClone.classList.add("active");
        })
        phraseClone.addEventListener("mouseout", function () {
            if (!phraseClone.classList.contains("selected")) {
                phraseClone.classList.remove("active");
            }
        });
        phraseClone.addEventListener("click", function () {
            for (const phrase of document.querySelectorAll(".phrase.selected")) {
                phrase.classList.remove("selected", "active", "related-passage");
            }
            phraseClone.classList.add("active", "selected", "related-passage");
            const originalPhrase = document.querySelector(`#${phraseClone.getAttribute("data-original-id")}`);
            originalPhrase.classList.add("selected", "active");
            goToElement(originalPhrase);
        });
    }

    return [parent, parentClone];
}


function goToElementId(elementId) {
    const element = document.getElementById(elementId);
    goToElement(element);
}


function goToElement(element) {
    element.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
}


function getLocationById(elementId) {
    let element = document.querySelector(`#${elementId}`);

    if (element === null) element = document.querySelector(`.${elementId}`);
    if (element === null) return null;

    return getLocation(element);
}


function getLocation(element) {
    let sectionName = "";

    const ancestor = element.closest("section, figure, table");
    if (ancestor === null) {
        return sectionName;
    }

    if (ancestor.tagName.toLowerCase() === "section") {
        let sectionTitle = ancestor.querySelector(".section-number");
        if (sectionTitle !== null && sectionTitle.parentNode !== null) {
            // Parent node should be the header containing the title, and the section number.
            sectionName = `Section ${sectionTitle.parentNode.textContent}`;
        }
        else {
            sectionTitle = ancestor.querySelector("em");
            if (sectionTitle !== null) {
                sectionName = sectionTitle.textContent;
            }
        }
    } else if (ancestor.tagName.toLowerCase() === "figure") {
        let sectionTitle = ancestor.querySelector("figcaption.bidirectional");
        if (sectionTitle !== null) {
            sectionName = sectionTitle.getAttribute("data-title");
        }
    } else if (ancestor.tagName.toLowerCase() === "table") {
        // TODO(andrewhead): test this out, I haven't had a chance to test this yet.
        let sectionTitle = ancestor.querySelector(".table-number");
        if (element) {
            sectionName = sectionTitle.textContent;
        }
    }

    sectionName = sectionName.trim();
    sectionName = sectionName.replace(/\s+/g, " "); // Reduce long spaces.
    sectionName = sectionName.replace(/[\.:,]$/, ""); // trim punctuation at the end of the string.

    return sectionName;
}


function getParentLocation(element) {
    return getLocation(element.parentNode);
}


function mergeCaptions() {
    for (const captionType of ["figcaption", ".table-caption"]) {
        for (const captionElement of document.querySelectorAll(captionType)) {
            if (captionElement.children.length === 2) {
                const figureNumberElement = captionElement.children[0];
                const figureNumberText = figureNumberElement.textContent;
                captionElement.setAttribute("data-title", figureNumberText);
                captionElement.classList.add("bidirectional");
                figureNumberElement.textContent = `${figureNumberText} `;
                const figureTitleElement = captionElement.children[1];

                while (figureNumberElement.childNodes.length > 0) {
                    captionElement.appendChild(figureNumberElement.childNodes[0]);
                }

                while (figureTitleElement.childNodes.length > 0) {
                    captionElement.appendChild(figureTitleElement.childNodes[0]);
                }

                figureNumberElement.remove();
                figureTitleElement.remove();
            }
        }
    }
}


function disableElements(enabled) {
    if (enabled) {
        for (const figureBaseId of figureBaseIds) {
            for (const elementId of paperData[figureBaseId]["removed"]) {
                const element = document.getElementById(elementId);
                if (element) {
                    element.classList.remove("phrase", "caption", "fig1", "fig2", "fig3");
                }
            }
        }
    }
}