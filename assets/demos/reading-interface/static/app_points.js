function setUpPoints(data) {
    for (const figureBaseId of figureBaseIds) {
        const pointsData = data[figureBaseId]["entity2points"];
        for (const [entity, entityData] of Object.entries(pointsData)) {
            for (const version of ["bidirectional", "mini"]) {
                const coords = entityData["coordinates"];
                const pointId = `${figureBaseId}-${version}-point-${entity}`;
                addPoint(figureBaseId, version, pointId, coords, entityData, version);
            }
        }
    }
}


function addPoint(figureBaseId, version, pointId, coords, entityData, pointType = "", pointClasses = [], addLabel = false) {
    if (coords.length === 0) {
        delete paperData[figureBaseId]["entity2points"][entityData["entity"]];
        return;
    }
    if (entityData["phrases"].length === 0) {
        delete paperData[figureBaseId]["entity2points"][entityData["entity"]];
        return;
    }

    const phraseIds = [];
    for (const phraseId of entityData["phrases"]) {
        let phrase = document.getElementById(phraseId);
        if (!phrase) {
            phrase = document.querySelector(`.${phraseId}`);
        }
        if (phrase) {
            if (phrase.closest("figcaption, p, div").style.display !== "none") {
                phraseIds.push(phraseId);
            }
        }
    }

    const canvas = document.querySelector(`#${figureBaseId}-${version}-svg .pan-zoom-group`);
    const scale = 1;

    for (const coord of coords) {
        const x = coord[0];
        const y = coord[1];

        const pointG = document.createElementNS("http://www.w3.org/2000/svg", "g");
        pointG.id = `${pointId}-${x}-${y}`;
        pointG.classList.add("point-g");
        pointG.classList.add(...pointClasses);
        if (!entityData.linksEnabled) pointG.classList.add("hidden");
        if (entityData["linking"] && phraseIds.length > 0) {
            pointG.classList.add("linking");
        }
        pointG.setAttribute("data-coordinates-id", pointId);
        pointG.setAttribute("data-label", entityData["entity"]);
        canvas.appendChild(pointG);

        const linkingButton = document.getElementById("linking-activate");

        if (pointType !== "walkthrough") {
            jQuery(pointG).bind("proximity", { max: spotlightRadius }, function (_, __, distance) {
                if (linkingButton.classList.contains("activated")) {
                    if (distance <= spotlightRadius) {
                        pointG.classList.add("currently-visible");
                    }
                    else {
                        pointG.classList.remove("currently-visible");
                    }
                }
            });
        }

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.id = `${version}-circle-${pointId}`;
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", pointSize * scale);
        circle.classList.add("point");
        if (entityData["linking"] && phraseIds.length > 0) {
            circle.classList.add("linking");
        }
        pointG.appendChild(circle);

        if (addLabel) {
            const labelContainer = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
            labelContainer.classList.add("label-container");
            const labelOffset = 0;
            labelContainer.setAttribute("x", x + pointSize + labelOffset);
            labelContainer.setAttribute("y", y + pointSize + labelOffset);
            const label = document.createElementNS("http://www.w3.org/1999/xhtml", "div");
            label.id = `${version}-label-${pointId}`;
            label.textContent = entityData["entity"];
            label.classList.add("entity-label");
            labelContainer.appendChild(label);
            pointG.appendChild(labelContainer);
            adjustLabelPosition(label);
        }

        if (phraseIds.length) {
            pointG.setAttribute("data-phrase-ids", phraseIds.join(" "));
        }
        else {
            pointG.classList.add("hidden");
        }
    }
}


function adjustLabelPosition(label) {
    // Get it to appear within the SVG.
    // Then, make sure it doesn't overlap other labels.
    const svg = label.closest("svg");
    const container = label.parentElement;

    const svgWidth = Number(svg.getAttribute("width"));
    const svgHeight = Number(svg.getAttribute("height"));

    // Label W/H are in client dimensions because it is in a foreign object.
    // So we have to cast its W/H relative to the SVG.
    const labelBox = label.getBoundingClientRect();
    let labelX = Number(container.getAttribute("x"));
    let labelY = Number(container.getAttribute("y"));
    let labelSvgWidth = labelBox.width * svgWidth / svg.clientWidth;
    let labelSvgHeight = labelBox.height * svgHeight / svg.clientHeight;

    const PADDING = 5;
    if (labelX < PADDING) {
        labelX = PADDING;
    }
    if (labelX >= svgWidth - labelSvgWidth - PADDING) {
        labelX = svgWidth - labelSvgWidth - PADDING;
    }
    if (labelY < PADDING) {
        labelY = PADDING;
    }
    if (labelY >= svgHeight - labelSvgHeight - PADDING) {
        labelY = svgHeight - labelSvgHeight - PADDING;
    }
    container.setAttribute("x", labelX);
    container.setAttribute("y", labelY);
}