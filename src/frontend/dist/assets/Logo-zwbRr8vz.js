import { e as createLucideIcon, j as jsxRuntimeExports } from "./index-P1Wew9P3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode);
function Logo({
  size = 40,
  showText = true,
  className = ""
}) {
  const iconSize = size;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-2.5 ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: iconSize,
        height: iconSize,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "20", cy: "20", r: "20", fill: "oklch(0.72 0.1 215)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M20 6C13.373 6 8 11.373 8 18",
              stroke: "white",
              strokeWidth: "1.8",
              strokeLinecap: "round",
              fill: "none",
              opacity: "0.75"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M8 18C8 24.627 13.373 30 20 30",
              stroke: "white",
              strokeWidth: "1.8",
              strokeLinecap: "round",
              fill: "none",
              opacity: "0.75"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M20 30C26.627 30 32 24.627 32 18",
              stroke: "white",
              strokeWidth: "1.8",
              strokeLinecap: "round",
              fill: "none",
              opacity: "0.75"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M32 18C32 11.373 26.627 6 20 6",
              stroke: "white",
              strokeWidth: "1.8",
              strokeLinecap: "round",
              fill: "none",
              opacity: "0.75"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M17.5 5.5L20 8L22.5 5.5",
              stroke: "white",
              strokeWidth: "1.8",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              fill: "none",
              opacity: "0.75"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M8 18h4l2 -4 3 8 2 -8 2 5 2 -1 4 0",
              stroke: "white",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              fill: "none"
            }
          )
        ]
      }
    ),
    showText && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl tracking-tight text-foreground select-none", children: "LifeSync" })
  ] });
}
export {
  CircleAlert as C,
  Logo as L
};
