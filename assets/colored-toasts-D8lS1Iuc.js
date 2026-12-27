import { _ as renderRecipe, g as Nav, v as require_jsx_runtime } from "./components-DNtOVHeA.js";
import { n as __vitePreload, t as Sandpack } from "./Sandpack-CC4SXOYB.js";
// recipe-gallery/colored-toasts.tsx
var import_jsx_runtime = require_jsx_runtime();
var styles = (await __vitePreload(async () => {
	const { default: __vite_default__ } = await import("./colored-toasts-styles-BIdwGEgV.js");
	return { default: __vite_default__ };
}, [])).default;
var src = (await __vitePreload(async () => {
	const { default: __vite_default__ } = await import("./colored-toasts-src-CUy3ytGh.js");
	return { default: __vite_default__ };
}, [])).default;
function Recipe() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(Nav, { recipeGallery: true }),
		/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Colored Toasts" }),
		/* @__PURE__ */ import_jsx_runtime.jsx(Sandpack, {
			files: {
				"/App.ts": src,
				"/styles.css": styles
			},
			previewHeight: 250
		})
	] });
}
renderRecipe(/* @__PURE__ */ import_jsx_runtime.jsx(Recipe, {}));
