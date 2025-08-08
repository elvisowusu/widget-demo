// public/widget.js
(function () {
  // prevent double-loading
  if (window.__boafo_zoom_widget_loaded) return;
  window.__boafo_zoom_widget_loaded = true;

  // --- 1) inject styles ---
  const style = document.createElement("style");
  style.innerHTML = `
    #boafo-zoom-container {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      font-family: sans-serif;
    }
    #boafo-zoom-button {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #1a73e8;
      color: #fff;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      transition: transform .2s;
    }
    #boafo-zoom-button:hover { transform: scale(1.1); }
    #boafo-zoom-panel {
      display: none;
      margin-top: 8px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      padding: 12px;
      width: 180px;
      text-align: center;
    }
    #boafo-zoom-panel.visible { display: block; }
    #boafo-zoom-slider { width: 100%; }
    #boafo-zoom-label { font-size: 14px; margin-bottom: 6px; display: block; }
  `;
  document.head.appendChild(style);

  // --- 2) build DOM ---
  const container = document.createElement("div");
  container.id = "boafo-zoom-container";

  // toggle button
  const btn = document.createElement("button");
  btn.id = "boafo-zoom-button";
  btn.innerHTML = "🔍";
  container.appendChild(btn);

  // panel
  const panel = document.createElement("div");
  panel.id = "boafo-zoom-panel";
  panel.innerHTML = `
    <label id="boafo-zoom-label">Zoom: 100%</label>
    <input id="boafo-zoom-slider" type="range" min="50" max="200" value="100" />
  `;
  container.appendChild(panel);

  document.body.appendChild(container);

  // --- 3) wire logic ---
  btn.addEventListener("click", () => {
    panel.classList.toggle("visible");
  });

  const slider = panel.querySelector("#boafo-zoom-slider");
  const label  = panel.querySelector("#boafo-zoom-label");

  slider.addEventListener("input", (e) => {
    const val = e.target.value;
    // adjust host page zoom
    document.documentElement.style.zoom = val + "%";
    label.textContent = `Zoom: ${val}%`;
  });
})();
