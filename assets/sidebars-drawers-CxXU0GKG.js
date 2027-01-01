import { _ as renderRecipe, g as Nav, v as require_jsx_runtime } from "./components-BD7-KIY3.js";
import { n as __vitePreload, t as Sandpack } from "./Sandpack-Dk0497_0.js";
// recipe-gallery/sidebars-drawers.tsx
var import_jsx_runtime = require_jsx_runtime();
var html = (await __vitePreload(async () => {
	const { default: __vite_default__ } = await import("./sidebars-drawers-html-Bx_KYKmm.js");
	return { default: __vite_default__ };
}, [])).default;
var styles = (await __vitePreload(async () => {
	const { default: __vite_default__ } = await import("./sidebars-drawers-styles-Cal7WOQ3.js");
	return { default: __vite_default__ };
}, [])).default;
var src = (await __vitePreload(async () => {
	const { default: __vite_default__ } = await import("./sidebars-drawers-src-B32Eeshs.js");
	return { default: __vite_default__ };
}, [])).default;
function Recipe() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(Nav, { recipeGallery: true }),
		/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Sidebars and Drawers (Left, Right, Top, Bottom)" }),
		/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
			"Drawers are popups with ",
			/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "position" }),
			", ",
			/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "grow" }),
			" and some CSS. The bottom drawer can be closed by swiping its handle down."
		] }),
		/* @__PURE__ */ import_jsx_runtime.jsx(Sandpack, {
			files: {
				"/App.ts": src,
				"/styles.css": styles,
				"/index.html": {
					code: html,
					hidden: true
				}
			},
			editorHeight: 650,
			previewHeight: 400
		})
	] });
}
renderRecipe(/* @__PURE__ */ import_jsx_runtime.jsx(Recipe, {}));
