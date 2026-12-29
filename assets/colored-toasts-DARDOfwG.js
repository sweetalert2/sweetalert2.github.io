import { _ as renderRecipe, g as Nav, v as require_jsx_runtime } from "./components-DRt1o4Sr.js";
import { n as __vitePreload, t as Sandpack } from "./Sandpack-CZ92B-9z.js";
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
		/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Solid Color Toasts" }),
		/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
			"Since v11.27.0, toasts are lightly tinted with the color of their icon by default. For a stronger tint, increase",
			" ",
			/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "--swal2-toast-tint" }),
			" (",
			/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "14%" }),
			" by default). Use this recipe for a solid background with a white icon and white text."
		] }),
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
