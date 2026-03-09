import "./styles.css";
import "./components/hola-lit";
import "@dile/ui/components/nav/nav.js";
import "@dile/ui/components/tabs/tabs.js";
import "@dile/ui/components/pages/pages.js";
import "@dile/ui/components/menu-hamburger/menu-hamburger.js";
import "@dile/ui/components/selector/selector.js";
import "@dile/ui/components/selector/selector-item.js";

// Close the menu when a new item is selected
document
  .getElementById("mainselector")
  .addEventListener("dile-selected-changed", (e) => {
    document.querySelector("dile-menu-hamburger").close();
  });

console.log("Hello, Vite with Lit!");
