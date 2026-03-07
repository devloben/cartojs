export function addLayerPanelToggle(map, panelId = "layer-panel") {
  const panel = document.getElementById(panelId);
  const closeBtn = document.getElementById("layer-panel-close");
  if (!panel) throw new Error(`Panel introuvable: #${panelId}`);
  if (!closeBtn) throw new Error("Bouton fermer introuvable.");

  const ToggleControl = L.Control.extend({
    options: { position: "bottomright" },
    onAdd() {
      const btn = L.DomUtil.create("button", "layer-toggle-btn");
      btn.type = "button";
      btn.setAttribute("aria-label", "Ouvrir les couches");
      btn.innerHTML = '<i data-lucide="layers-2"></i>';

      const setPanelOpen = (open) => {
        panel.classList.toggle("is-open", open);
        panel.setAttribute("aria-hidden", String(!open));
        btn.classList.toggle("is-hidden", open);
      };

      L.DomEvent.disableClickPropagation(btn);
      L.DomEvent.on(btn, "click", () => setPanelOpen(true));
      closeBtn.addEventListener("click", () => setPanelOpen(false));
      map.on("click", () => setPanelOpen(false));

      requestAnimationFrame(() => window.lucide.createIcons());

      return btn;
    },
  });

  map.addControl(new ToggleControl());
}
