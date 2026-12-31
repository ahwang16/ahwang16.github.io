var figureBaseIds = [];
var paperName = "";
var sidePanelLength = 0;
var numSegments = {};
var linkingDisplay = {};
var appendixFigures = [];
var pointSize = 15;
var spotlightRadius = 50;
var paperData = {};

var activeParent;
var activeElement;
var activePhrase;
var activeMiniFig;
var activeParents = [];
var activeParentClones = [];
var activeFigureBaseId;
var selectedPoints = [];
var activeMirrorPoints = [];
var selectedPhrases = [];

var debug = false;
var loggingEnabled = true;

var popoutHandleHeight = 50;
var popoutDrag = false;
var popoutOffsetX = 0;
var popoutOffsetY = 0;
var resizing = false;

var dragged = false;

window.onload = setup();

function setup() {
    document.addEventListener("DOMContentLoaded", function () {
        deactivateHyperlinks();  // Unnecessary if we preprocess HTML offline

        const condition = "";

        $.get("paper-data.json", null, null, "text").done(function (get_paper_data) {
            paperData = JSON.parse(get_paper_data);

            for (const figureId of paperData.figureIds) {
                const e2p = {};
                for (const [entity, entityData] of Object.entries(paperData[figureId]["entity2points"])) {
                    if (entityData.coordinates.length > 0) {
                        e2p[entity] = entityData;
                    }
                }
                paperData[figureId]["entity2points"] = e2p;
            }
            console.log(paperData);
            paperName = paperData["paperName"];
            figureBaseIds = paperData["figureIds"];
            loggingEnabled = paperData["loggingEnabled"];
            mergeCaptions();
            setUpTopRibbon(!paperData.baseline && paperData.linksEnabled);
            if (!paperData.baseline) {
                setUpSidePanel(paperData);
                setUpVisualIndex();
            }
            setUpFigures(paperData, condition);
            if (!paperData.baseline) {
                setUpPoints(paperData);
                addPhraseListeners(paperData);
                addPointListeners(paperData);
            }
            if (!paperData.baseline && paperData.walkthroughsEnabled) setUpWalkthroughs(paperData);
            disableElements(paperName === "dynamic");

            if (debug) {
                openSidePanel(false);
                for (const minifig of document.querySelectorAll(".mini")) {
                    minifig.classList.remove("hidden");
                }
            }

            logEvent("entered-setup", {});

            if (!paperData.baseline) setUpPopout();
            if (!paperData.baseline && paperData.linksEnabled) activateBidirectional();
        });

        // Report scroll events whenever the main content scrolls.
        const mainContainer = document.querySelector("main");
        mainContainer.addEventListener("scroll", function () {
            logEvent("scroll-changed", getDocumentMap(), 500);
        });
        window.addEventListener("resize", function () {
            logEvent("resize-changed", getDocumentMap(), 500);
        });
        window.addEventListener("keydown", function (e) {
            if ((e.ctrlKey || e.metaKey)) {
                if (e.key === "f") {
                    e.preventDefault();
                }
                else if (e.key === "c" && window.getSelection) {
                    logEvent("ctrl-c", { "selection": window.getSelection().toString() });
                }
            }
        });
    });
}


function setUpPopout() {
    const popout = document.createElementNS("http://www.w3.org/2000/svg", "image");
    popout.classList.add("popout");

    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.classList.add("pan-zoom-group");
    g.appendChild(popout);

    const popoutSVG = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    popoutSVG.id = "popout-svg";
    popoutSVG.classList.add("popout-svg", "currently-visible");
    popoutSVG.appendChild(g);

    const popoutContainer = document.createElement("div");
    popoutContainer.id = "popout-container";
    popoutContainer.classList.add("popout-container", "hidden");
    popoutContainer.style.width = "50%";
    popoutContainer.setAttribute("data-figure-base-id", "");

    const popoutHandle = document.createElement("div");
    popoutHandle.classList.add("popout-handle");

    const exitButton = document.createElement("button");
    exitButton.id = "popout-exit-button";
    exitButton.classList.add("activate", "popout-button");

    const exitIcon = document.createElement("img");
    exitIcon.src = "static/resources/icons/close4.png";
    exitIcon.classList.add("icon-button");
    exitButton.appendChild(exitIcon);

    exitButton.addEventListener("click", () => {
        popoutContainer.classList.add("hidden");
        logEvent("exit-popout", {});
    });

    popoutHandle.addEventListener("mousedown", function (e) {
        popoutDrag = true;
        e.preventDefault();
        const rect = popoutContainer.getBoundingClientRect();
        popoutOffsetX = e.clientX - rect.left;
        popoutOffsetY = e.clientY - rect.top;
    });

    popoutHandle.addEventListener("mouseup", function () {
        popoutDrag = false;
    });

    popoutHandle.addEventListener("mousemove", function (e) {
        if (popoutDrag) {
            e.preventDefault();
            popoutContainer.style.left = `${e.clientX - popoutOffsetX}px`;
            popoutContainer.style.top = `${e.clientY - popoutOffsetY}px`;
        }
    });

    popoutHandle.appendChild(exitButton);

    const resetButton = document.createElement("button");
    resetButton.id = "popout-reset-button";
    resetButton.classList.add("activate", "popout-button");
    const resetIcon = document.createElement("img");
    resetIcon.src = "static/resources/icons/clear.png";
    resetIcon.classList.add("icon-button");
    resetButton.appendChild(resetIcon);
    const label = document.createElement("span");
    label.textContent = "Reset Size";
    resetButton.appendChild(label);

    popoutHandle.appendChild(resetButton);

    const title = document.createElement("span");
    title.id = "popout-title";
    title.style.fontFamily = "'Noto Sans', Verdana, sans-serif";
    title.style.fontWeight = "bold";
    title.style.position = "absolute";
    title.style.left = "50%";
    popoutHandle.appendChild(title);

    const resizer = document.createElement("div");
    resizer.classList.add("resizer");

    popoutContainer.appendChild(popoutHandle);
    popoutContainer.appendChild(popoutSVG);
    popoutContainer.appendChild(resizer);

    const paperContent = document.querySelector("#paper-content");
    paperContent.appendChild(popoutContainer);
}


function updatePopout(figureBaseId) {
    const popoutContainer = document.getElementById("popout-container");
    const svg = document.querySelector(`#${figureBaseId}-bidirectional-svg`);
    const pattern = /\((.*)\)/;
    const src = svg.getAttribute("background").match(pattern)[1];
    const popoutSVG = popoutContainer.querySelector(".popout-svg");
    popoutSVG.id = `${figureBaseId}-popout-svg`;
    popoutSVG.classList.add("currently-visible");
    popoutSVG.setAttribute("background", `url(${src})`);
    popoutSVG.setAttribute("background-size", "cover");
    popoutSVG.setAttribute("viewBox", svg.getAttribute("viewBox"));
    const popoutImage = popoutContainer.querySelector("image.popout");
    popoutImage.setAttribute("href", src);
    popoutContainer.querySelector("#popout-title").textContent = `Figure ${/(\d+)/.exec(figureBaseId)[1]}`;
    logEvent("open-popout", { "figureId": figureBaseId });

    const rect = popoutContainer.getBoundingClientRect();
    const height = parseInt(svg.getAttribute("height"));
    const width = parseInt(svg.getAttribute("width"));
    const ratio = width / height;
    popoutContainer.style.height = `${rect.width / ratio + popoutHandleHeight}px`;

    const main = document.querySelector("main");
    const mainRect = main.getBoundingClientRect();
    popoutContainer.style.left = `${(mainRect.width - rect.width) / 2}px`;
    popoutContainer.style.top = `${(mainRect.height - rect.height) / 2 * 0.6}px`;

    const popoutHandle = popoutContainer.querySelector(".popout-handle");
    popoutHandle.style.flex = `0 0 ${popoutHandleHeight}px`;

    const resetButton = popoutContainer.querySelector("#popout-reset-button");
    resetButton.addEventListener("click", () => {
        popoutContainer.style.transform = "";
        popoutContainer.style.width = `${width}px`;
        popoutContainer.style.height = `${height + popoutHandleHeight}px`;
    });

    const resizer = popoutContainer.querySelector(".resizer");
    resizer.addEventListener("mousedown", function (e) {
        resizing = true;
        e.preventDefault();
    });

    document.addEventListener("mouseup", function () {
        if (resizing) resizing = false;
    });

    document.addEventListener("mousemove", function (e) {
        if (resizing) {
            e.preventDefault();
            let resizingOffsetX = e.clientX - rect.right;
            let resizingOffsetY = e.clientY - rect.bottom;
            let newWidth = rect.width + resizingOffsetX;
            let newHeight = rect.height + resizingOffsetY;

            newHeight = newWidth / ratio;

            popoutContainer.style.width = `${newWidth}px`;
            popoutContainer.style.height = `${newHeight + popoutHandleHeight}px`;
        }
    });

    for (const point of popoutSVG.querySelectorAll(".point-g")) {
        point.remove();
    }

    for (const point of svg.querySelectorAll("g.point-g")) {
        const pointClone = point.cloneNode(true);
        pointClone.id = point.id.replaceAll("bidirectional", "popout");
        const circleClone = pointClone.querySelector("circle");
        circleClone.id = circleClone.id.replaceAll("bidirectional", "popout");
        popoutSVG.appendChild(pointClone);
        addPointListener(pointClone.id, "popout", "");
        const linkingButton = document.getElementById("linking-activate");
        if (!linkingButton.classList.contains("activated")) {
            pointClone.classList.add("hidden");
        }
    }
}


function addPointListeners(data) {
    for (const figureBaseId of figureBaseIds) {
        for (const entity of Object.keys(data[figureBaseId]["entity2points"])) {
            for (const coord of data[figureBaseId]["entity2points"][entity]["coordinates"]) {
                let pointId = `${figureBaseId}-bidirectional-point-${entity}-${coord[0]}-${coord[1]}`;
                let mirrorId = `${figureBaseId}-mini-point-${entity}-${coord[0]}-${coord[1]}`;
                addPointListener(pointId, "bidirectional", mirrorId);

                pointId = `${figureBaseId}-mini-point-${entity}-${coord[0]}-${coord[1]}`;
                mirrorId = `${figureBaseId}-bidirectional-point-${entity}-${coord[0]}-${coord[1]}`;
                addPointListener(pointId, "mini", mirrorId);
            }
        }
    }
}


function addPointListener(pointId, version, mirror) {
    const linkingButton = document.getElementById("linking-activate");
    const point = document.getElementById(pointId);
    let newCx;
    let newCy;

    if (!point) return;
    const figureBaseId = pointId.split("-")[0];

    point.addEventListener("mouseover", function () {
        if (linkingButton.classList.contains("activated")) {
            logEvent("hovered-point", { "pointId": pointId });
            if (point.classList.contains("linking")) {
                for (const phraseId of point.getAttribute("data-phrase-ids").split(" ")) {
                    const phrase = document.getElementById(phraseId);
                    if (phrase) {
                        phrase.classList.add("active");
                    }
                }
            }
            point.classList.add("active");
            point.parentNode.appendChild(point);
        }
    });
    point.addEventListener("mouseout", function () {
        if (linkingButton.classList.contains("activated")) {
            if (point.classList.contains("linking")) {
                for (const phraseId of point.getAttribute("data-phrase-ids").split(" ")) {
                    const phrase = document.getElementById(phraseId);
                    if (phrase && !phrase.classList.contains("selected")) {
                        phrase.classList.remove("active");
                    }
                }
            }
            if (!point.classList.contains("selected")) {
                point.classList.remove("active");
            }
        }
    });
    point.addEventListener("click", function () {
        if (!dragged && (linkingButton.classList.contains("activated") || point.classList.contains("currently-visible"))) {
            logEvent("clicked-point", { "pointId": pointId, "linking_activated": linkingButton.classList.contains("activated") });
            activeElement = point.closest("figure");
            if (activeMiniFig) {
                activeMiniFig.classList.add("hidden");
                const svg = activeMiniFig.querySelector("svg");
                const vbh = svg.getAttribute("height");
                const vbw = svg.getAttribute("width");
                svg.setAttribute("viewBox", `0 0 ${vbw} ${vbh}`);
                svg.classList.remove("panned-or-zoomed");
                let panZoomGroup = svg.querySelector(".pan-zoom-group");
                panZoomGroup.setAttribute("transform", "translate(0, 0)");
            }
            for (const flash of document.querySelectorAll(".flash")) {
                flash.classList.remove("flash");
            }
            for (const activePhrase of document.querySelectorAll(".phrase.selected")) {
                activePhrase.classList.remove("active", "selected");
            }

            for (const activePoint of document.querySelectorAll(".point-g.selected")) {
                activePoint.classList.remove("active", "currently-visible", "selected");
            }

            let phraseIds = point.getAttribute("data-phrase-ids");
            if (phraseIds) {
                phraseIds = phraseIds.split(" ");
            }
            else {
                phraseIds = [];
            }
            let evidenceIds = point.getAttribute("data-evidence-ids");
            if (evidenceIds) {
                evidenceIds = evidenceIds.split(" ");
            }
            else {
                evidenceIds = [];
            }

            for (const phraseId of phraseIds.concat(evidenceIds)) {
                const phrase = document.getElementById(phraseId);
                if (phrase) {
                    phrase.classList.add("active", "selected");
                }
            }
            if (point.classList.contains("walkthrough-point")) {
                const description = document.getElementById("side-panel-description");
                description.classList.remove("hidden");
                description.lastChild.textContent = point.getAttribute("data-walkthrough-text");
            }

            openSidePanel();
            createSidePanelContent(phraseIds, evidenceIds, figureBaseId, point.getAttribute("data-label"));

            point.classList.add("active", "selected");
            point.parentNode.appendChild(point);
            activeElement = point;
            selectedPoints.push(point);

            const mirrorPoint = document.getElementById(mirror);
            if (mirrorPoint) {
                mirrorPoint.classList.add("active", "selected", "currently-visible");
                selectedPoints.push(mirrorPoint);
            }

            const labelArea = document.getElementById(`${figureBaseId}-bidirectional-label`);
            labelArea.classList.remove("hidden");
            labelArea.textContent = point.getAttribute("data-label");
        }
        dragged = false;
    });
}


function addPhraseListeners(data) {
    for (const figureBaseId of figureBaseIds) {
        for (const phraseId of Object.keys(data[figureBaseId]["all_phrases"])) {
            addPhraseListener(phraseId, data[figureBaseId]["all_phrases"][phraseId]);
        }
    }
}


function addPhraseListener(phraseId, phraseInfo) {
    const phrase = document.getElementById(phraseId);
    if (!phrase) return;
    const figureBaseId = phraseId.split("-")[0];

    phrase.addEventListener("mouseover", function () {
        if (phrase.classList.contains("visible")) {
            logEvent("hovered-phrase", { "phraseId": phraseId });
            for (const coordId of phraseInfo) {
                const point = document.getElementById(`${figureBaseId}-bidirectional-point-${coordId}`);
                if (point) {
                    point.classList.add("linked", "currently-visible");
                    point.parentNode.appendChild(point);
                }
            }
            phrase.classList.add("active");
        }
    });
    phrase.addEventListener("mouseout", function () {
        if (phrase.classList.contains("visible")) {
            logEvent("left-phrase", { "phraseId": phraseId });
            if (!phrase.classList.contains("selected")) {
                for (const coordId of phraseInfo) {
                    const point = document.getElementById(`${figureBaseId}-bidirectional-point-${coordId}`);
                    if (point) {
                        point.classList.remove("linked", "currently-visible");
                    }
                }
                phrase.classList.remove("active");
            }
        }
    });
    phrase.addEventListener("click", function () {
        if (phrase.classList.contains("visible")) {
            logEvent("clicked-phrase", { "phraseId": phraseId });
            activeElement = phrase;
            if (activeMiniFig) {
                activeMiniFig.classList.add("hidden");
                if (activeMiniFig) {
                    activeMiniFig.classList.add("hidden");
                    const svg = activeMiniFig.querySelector("svg");
                    const vbh = svg.getAttribute("height");
                    const vbw = svg.getAttribute("width");
                    svg.setAttribute("viewBox", `0 0 ${vbw} ${vbh}`);
                    svg.classList.remove("panned-or-zoomed");
                    let panZoomGroup = svg.querySelector(".pan-zoom-group");
                    panZoomGroup.setAttribute("transform", "translate(0, 0)");
                }
            }
            for (const flash of document.querySelectorAll(".flash")) {
                flash.classList.remove("flash");
            }
            for (const activePoint of document.querySelectorAll(".point-g.selected")) {
                activePoint.classList.remove("linked", "active", "selected", "currently-visible");
            }
            for (const activePhrase of document.querySelectorAll(".phrase.selected")) {
                activePhrase.classList.remove("active", "selected");
            }

            const phraseIds = [];
            const evidenceIds = [];
            const labels = [];
            for (const coordId of phraseInfo) {
                for (const version of ["bidirectional", "mini"]) {
                    const pointId = `${figureBaseId}-${version}-point-${coordId}`
                    const point = document.getElementById(pointId);
                    if (point) {
                        point.classList.add("linked", "active", "selected");
                        point.parentNode.appendChild(point);
                        labels.push(point.getAttribute("data-label"));

                        if (version === "bidirectional") {
                            let ids = point.getAttribute("data-phrase-ids");
                            if (ids) {
                                phraseIds.push(...ids.split(" "));
                            }
                            ids = point.getAttribute("data-evidence-ids");
                            if (ids) {
                                evidenceIds.push(...ids.split(" "));
                            }
                            if (point.classList.contains("walkthrough-point")) {
                                const description = document.getElementById("side-panel-description");
                                description.classList.remove("hidden");
                                description.lastChild.textContent = point.getAttribute("data-walkthrough-text");
                            }

                            openSidePanel();
                            createSidePanelContent(phraseIds, evidenceIds, figureBaseId, point.getAttribute("data-label"));
                        }
                    }
                }
            }

            phrase.classList.add("active", "selected");
            openSidePanel();
            createSidePanelContent(phraseIds, evidenceIds, figureBaseId, labels[0]);

            const labelArea = document.getElementById(`${figureBaseId}-bidirectional-label`);
            labelArea.classList.remove("hidden");
            const uniqueLabels = [...new Set(labels)];
            labelArea.textContent = uniqueLabels.join(", ");
        }
    });
}


function setUpSidePanel(data) {
    const sidePanelExit = document.createElement("button");
    sidePanelExit.id = "side-panel-button-exit";
    sidePanelExit.classList.add("panel-button", "activate");

    const sidePanelExitIcon = document.createElement("img");
    sidePanelExitIcon.src = "static/resources/icons/close4.png";
    sidePanelExitIcon.classList.add("icon-button");
    sidePanelExit.appendChild(sidePanelExitIcon);

    sidePanelExit.addEventListener("click", () => exitSidePanel(true));

    const sidePanelContainer = document.createElement("div");
    sidePanelContainer.classList.add("side-panel-container");
    sidePanelContainer.appendChild(sidePanelExit);

    const sidePanel = document.createElement("div");
    sidePanel.id = "side-panel";
    sidePanel.classList.add("large-panel", "hidden");
    sidePanel.setAttribute("data-hidden", "true");
    sidePanel.appendChild(sidePanelContainer);

    const mainElement = document.querySelector("main");
    mainElement.after(sidePanel);

    setUpFigures(data, "mini");

    const description = document.createElement("div");
    description.id = "side-panel-description";
    description.classList.add("full-doc-result", "panel-section");
    const descriptionTitle = document.createElement("span");
    descriptionTitle.classList.add("panel-header", "full-doc-subsection", "title-text");
    descriptionTitle.textContent = "Tell me more about this"
    description.appendChild(descriptionTitle);
    const descriptionText = document.createElement("p");
    descriptionText.id = "side-panel-description-text";
    descriptionText.classList.add("description");
    description.appendChild(descriptionText);
    sidePanelContainer.appendChild(description);

    sidePanelLength = sidePanelContainer.children.length;
}


function openSidePanel(removeCollections = true, debug = false) {
    const sidePanel = document.getElementById("side-panel");
    const isHidden = sidePanel.getAttribute("data-hidden");

    if (debug) {
        for (const minifig of document.querySelectorAll(".mini")) {
            minifig.classList.remove("hidden");
        }
    }

    if (isHidden) {
        const main = document.querySelector("main");
        main.style.width = "80%";
        sidePanel.setAttribute("data-hidden", "");
        sidePanel.classList.remove("hidden");
    }

    if (activeElement) {
        activeElement.scrollIntoView({ behavior: "instant", block: "center" });
    }

    while (removeCollections && sidePanel.firstChild.children.length > sidePanelLength) {
        sidePanel.firstChild.removeChild(sidePanel.firstChild.lastChild);
    }

    while (activeParents.length) {
        const activeParent = activeParents.pop();
        activeParent.classList.remove("in-side-panel");
    }
    activeParentClones = [];

    logEvent("opened-side-panel", {});
}


function createSidePanelContent(directIds, relatedIds, figureBaseId, entity) {
    const miniFig = document.getElementById(`${figureBaseId}-mini`);
    miniFig.classList.remove("hidden");
    activeMiniFig = miniFig;

    const sidePanel = document.getElementById("side-panel");

    if (directIds.length > 0) {
        const collectionDirect = document.createElement("div");
        collectionDirect.classList.add("panel-collection");
        const title = document.createElement("span");
        title.classList.add("panel-header", "full-doc-subsection", "title-text");
        title.textContent = "Direct references";
        collectionDirect.appendChild(title);
        for (const matchId of directIds) {
            createRelatedPassage(matchId, collectionDirect);
        }
        collectionDirect.lastChild.remove();
        sidePanel.firstChild.appendChild(collectionDirect);
    }

    if (relatedIds.length > 0) {
        const collectionRelated = document.createElement("div");
        collectionRelated.classList.add("panel-collection");
        const titleRelated = document.createElement("span");
        titleRelated.classList.add("panel-header", "full-doc-subsection", "title-text");
        titleRelated.textContent = "Other related passages";
        collectionRelated.appendChild(titleRelated);
        for (const matchId of relatedIds) {
            createRelatedPassage(matchId, collectionRelated);
        }
        collectionRelated.lastChild.remove();
        sidePanel.firstChild.appendChild(collectionRelated);
    }

    while (activeParents.length) {
        const activeParent = activeParents.pop();
        activeParent.classList.remove("in-side-panel");
    }
    activeParentClones = [];

    const description = document.getElementById("side-panel-description-text");
    description.textContent = paperData[figureBaseId]["walkthrough"][entity];
}


function createRelatedPassage(matchId, collection) {
    const [parent, parentClone] = getHighlightedParentContent(matchId, false)
    if (parentClone === null) return;
    if (parentClone.style.display === "none") return;
    parent.classList.add("in-side-panel");
    activeParents.push(parent);
    activeParentClones.push(parentClone);

    let result;
    if (parentClone.getAttribute("data-new-passage")) {
        result = document.createElement("div");
        result.id = `result-${parentClone.getAttribute("data-original-id")}`;
        result.classList.add("full-doc-result", "panel-section");
        parentClone.classList.add("full-doc-result", "match");

        const addlInfoContainer = document.createElement("div");
        addlInfoContainer.classList.add("context-toggle");

        const contextToggle = document.createElement("button");
        contextToggle.classList.add("context-toggle");
        contextToggle.textContent = "More";
        contextToggle.addEventListener("click", function (e) {
            logEvent("clicked-context-toggle", { "matchId": matchId, "expand": contextToggle.textContent === "More" });
            e.stopPropagation();
            parentClone.classList.toggle("active");

            if (contextToggle.textContent === "More") contextToggle.textContent = "Less";
            else contextToggle.textContent = "More";
        });
        addlInfoContainer.appendChild(contextToggle);

        const location = document.createElement("span");
        location.textContent = getLocationById(matchId);
        if (location.textContent === null) {
            location.textContent = "";
        }
        else if (location.textContent.includes("Figure")) {
            const figureNumber = location.textContent.match(/\d+/)[0];
            const figureId = matchId.split("-")[0].match(/(\d+)/)[0];
            if (figureNumber !== figureId) return;
            else var isCaption = true;
        }
        location.classList.add("location");
        addlInfoContainer.appendChild(location);

        result.appendChild(parentClone);
        result.appendChild(addlInfoContainer);

        result.addEventListener("click", function () {
            for (const p of parentClone.querySelectorAll(".phrase.visible")) {
                const op = document.getElementById(p.getAttribute("data-original-id"));
                op.classList.add("visible");
            }
            for (const r of document.querySelectorAll(".flash")) {
                r.classList.remove("flash");
            }
            parent.classList.add("flash");
            goToElement(parent);
        });

        if (isCaption) {
            collection.firstChild.after(result);
            const hr = document.createElement("hr");
            hr.classList.add("panel", "separator");
            result.after(hr);

        }
        else {
            collection.appendChild(result);
            const hr = document.createElement("hr");
            hr.classList.add("panel", "separator");
            collection.appendChild(hr);
        }
    }
    else {
        result = document.getElementById(`result-${parentClone.getAttribute("data-original-id")}`);
    }

    let phraseClone = parentClone.querySelector(`#${matchId}`);
    if (!phraseClone) phraseClone = parentClone.querySelector(`.${matchId}`);
    if (!phraseClone) return;
    phraseClone.id = "";
    phraseClone.classList.add("visible", "in-side-panel");
    phraseClone.classList.remove("main-text", "result-sentence");
    phraseClone.parentNode.classList.remove("result-sentence");

    const sentenceClone = phraseClone.parentNode;
    sentenceClone.classList.remove("result-sentence");
    if (sentenceClone.getAttribute("data-last")) {
        if (sentenceClone.nextSibling && sentenceClone.nextSibling.classList.contains("dotdotdot")) {
            sentenceClone.nextSibling.remove();
        }
    }

    if (sentenceClone.previousSibling && sentenceClone.previousSibling.nodeType === 1) {
        if (sentenceClone.previousSibling.classList.contains("result-sentence")) {
            const dotDotDot = document.createElement("span");
            dotDotDot.classList.add("dotdotdot");
            dotDotDot.textContent = " ... ";
            sentenceClone.before(dotDotDot);
        }
        else if (!sentenceClone.previousSibling.classList.contains("dotdotdot") && sentenceClone.previousSibling.previousSibling && sentenceClone.previousSibling.previousSibling.classList.contains("result-sentence")) {
            const dotDotDot = document.createElement("span");
            dotDotDot.classList.add("dotdotdot");
            dotDotDot.textContent = " ... ";
            sentenceClone.before(dotDotDot);
        }
    }
}


function resetSidePanel() {
    activeFigureBaseId = null;
    for (const flash of document.querySelectorAll(".flash")) {
        flash.classList.remove("flash");
    }
    while (selectedPoints.length) {
        selectedPoints.pop().classList.remove("active", "currently-visible", "selected");
    }
    while (activeMirrorPoints.length) {
        activeMirrorPoints.pop().classList.remove("active", "currently-visible", "selected");
    }
    while (selectedPhrases.length) {
        selectedPhrases.pop().classList.remove("active", "selected");
    }

    for (const p of document.querySelectorAll(".phrase.selected")) {
        p.classList.remove("selected", "active");
    }

    // removing current collections
    const sidePanelElement = document.getElementById("side-panel");
    const sidePanelContainer = sidePanelElement.firstChild;
    while (sidePanelContainer.children.length > sidePanelLength) {
        sidePanelContainer.removeChild(sidePanelContainer.lastChild);
    }

    while (activeParents.length) {
        activeParents.pop().classList.remove("in-side-panel");
    }
    activeParentClones = [];

    sidePanelElement.setAttribute("data-mode", "");

    activeElement = null;

    if (activeMiniFig) {
        activeMiniFig.classList.add("hidden");
        activeMiniFig = null;
    }
}


function exitSidePanel(reset = false) {
    const sidePanelElement = document.getElementById("side-panel");
    if (sidePanelElement.getAttribute("data-hidden") === "true") return;
    sidePanelElement.setAttribute("data-hidden", "true");
    sidePanelElement.classList.add("hidden");
    const main = document.querySelector("main");
    main.style.width = "auto";

    if (reset) resetSidePanel();

    logEvent("exited-side-panel", {});
}


function activateBidirectional() {
    if (debug) openSidePanel(true, true);
    exitSidePanel(true);
    const button = document.getElementById("linking-activate");
    button.classList.add("activated");
    const label = button.querySelector("span");
    label.textContent = "Hide Links";

    for (const figureBaseId of figureBaseIds) {
        const figure = document.getElementById(`${figureBaseId}-bidirectional`);
        const mirrorFigure = document.getElementById(`${figureBaseId}-mini`);

        figure.classList.add("linking", "currently-visible");
        mirrorFigure.classList.add("linking", "currently-visible");

        if (figure.getAttribute("data-walkthrough") === "active") deactivateWalkthrough(figure);
    }

    for (const phrase of document.querySelectorAll(".phrase:not(.generated)")) {
        phrase.classList.add("visible");
    }

    const popoutContainer = document.getElementById("popout-container");
    if (!popoutContainer.classList.contains("hidden")) {
        for (const point of popoutContainer.querySelectorAll(".point-g")) {
            point.classList.remove("hidden");
        }
    }
}


function deactivateBidirectional() {
    exitSidePanel(true);
    const button = document.getElementById("linking-activate");
    button.classList.remove("activated", "currently-visible");
    const label = button.querySelector("span");
    label.textContent = "Show Links";

    for (const figureBaseId of figureBaseIds) {
        const figure = document.getElementById(`${figureBaseId}-bidirectional`);
        const mirrorFigure = document.getElementById(`${figureBaseId}-mini`);

        figure.classList.remove("linking", "currently-visible");
        mirrorFigure.classList.remove("linking", "currently-visible");
        figure.querySelector("figcaption.walkthrough").classList.add("hidden");
        figure.querySelector("figcaption.label-area").classList.add("hidden");

        for (const point of figure.querySelectorAll(".point-g")) {
            point.classList.remove("active", "selected", "currently-visible");
        }
        for (const point of mirrorFigure.querySelectorAll(".point-g")) {
            point.classList.remove("active", "selected", "currently-visible");
        }
    }

    for (const phrase of document.querySelectorAll(".phrase")) {
        phrase.classList.remove("visible", "selected", "active");
    }

    const popoutContainer = document.getElementById("popout-container");
    if (!popoutContainer.classList.contains("hidden")) {
        for (const point of popoutContainer.querySelectorAll(".point-g")) {
            point.classList.add("hidden");
        }
    }
    // popoutContainer.classList.add("hidden");
}