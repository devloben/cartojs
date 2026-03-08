export function bindBasemapPanel(map, basemapDefs, defaultId, listId = "basemap-list"){
    const list = document.getElementById(listId)
    if(!list) throw new Error(`Liste introuvable: ${listId}`)
    
    const layerById = {}
    for(const[id, def] of Object.entries(basemapDefs)){
        layerById[id] = def.createLayer()
    }

    let activeId = defaultId
    layerById[activeId].addTo(map)

    for(const[id, def] of Object.entries(basemapDefs)){
        const label = document.createElement("label")
        label.innerHTML = `
            <li>
                <input type="radio" name="basemap" value="${id}" ${id === defaultId ? "checked" : ""}>
                ${def.label}
            </li>

        `
        list.appendChild(label)
    }

    list.addEventListener("change", (e) => {
        const nextId = e.target.value
        if(!layerById[nextId] || nextId === activeId) return

        map.removeLayer(layerById[activeId])
        layerById[nextId].addTo(map)
        activeId = nextId
    })
}