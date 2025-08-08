(function () {
  if (window.__BoafoAccessibilityLoaded) return;
  window.__BoafoAccessibilityLoaded = true;

  // Create styles
  const style = document.createElement("style");
  style.innerHTML = `
    #boafo-accessibility-toggle {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #111;
      color: #fff;
      padding: 10px 14px;
      border-radius: 50%;
      font-size: 20px;
      cursor: pointer;
      z-index: 1000000;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }

    #boafo-accessibility-toolbar {
      position: fixed;
      bottom: 80px;
      right: 20px;
      background: #fff;
      border: 1px solid #ccc;
      padding: 10px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000000;
      display: none;
      font-family: sans-serif;
    }

    #boafo-accessibility-toolbar button {
      background: #1a73e8;
      color: #fff;
      border: none;
      padding: 6px 10px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
    }

    #boafo-accessibility-toolbar button:hover {
      background: #1558b0;
    }
  `;
  document.head.appendChild(style);

  // Create toggle button
  const toggleBtn = document.createElement("div");
  toggleBtn.id = "boafo-accessibility-toggle";
  toggleBtn.innerHTML = "☰";
  document.body.appendChild(toggleBtn);

  // Create toolbar
  const toolbar = document.createElement("div");
  toolbar.id = "boafo-accessibility-toolbar";
  toolbar.innerHTML = `
    <button id="increase-font-btn">Increase Font Size</button>
  `;
  document.body.appendChild(toolbar);

  // Toggle logic
  toggleBtn.addEventListener("click", () => {
    toolbar.style.display = toolbar.style.display === "none" ? "block" : "none";
  });

  // Feature: Increase font size
  const increaseBtn = document.getElementById("increase-font-btn");
  let fontSizeMultiplier = 1;
  increaseBtn.addEventListener("click", () => {
    fontSizeMultiplier += 0.1;
    document.body.style.transform = `scale(${fontSizeMultiplier})`;
    document.body.style.transformOrigin = "top left";
  });
})();
