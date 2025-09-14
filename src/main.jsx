import React from "react";
import { createRoot } from "react-dom/client"; // <— FIX
import OnePageAWW from "./OnePageAWW.jsx";

// Dev path (Vite index.html)
const devRoot = document.getElementById("root");
if (devRoot) {
	createRoot(devRoot).render(<OnePageAWW />);
}

// Expose (facultatif, utile pour WordPress integration)
window.React = React;
window.ReactDOM = { createRoot };
window.AWW = OnePageAWW;

// Auto-mount (optionnel, WordPress)
(function () {
	function mount() {
		const el =
			document.getElementById("aww-root") || document.getElementById("aww-app");
		if (!el || el.dataset.mounted) return;
		el.dataset.mounted = "1";
		createRoot(el).render(<OnePageAWW />);
	}
	if (document.readyState === "loading")
		document.addEventListener("DOMContentLoaded", mount);
	else mount();
})();
