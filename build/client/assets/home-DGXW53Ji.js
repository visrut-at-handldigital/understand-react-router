import { a as reactExports, p as jsxRuntimeExports, w as withComponentProps } from "./chunk-WWGJGFF6-DifJZath.js";
const logoDark = "/assets/logo-dark-pX2395Y0.svg";
const logoLight = "/assets/logo-light-CVbx2LBR.svg";
function Welcome() {
  const [counter, setCounter] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex items-center justify-center pt-16 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center gap-16 min-h-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "flex flex-col items-center gap-9", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[500px] max-w-[100vw] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: logoLight,
          alt: "React Router",
          className: "block w-full dark:hidden"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: logoDark,
          alt: "React Router",
          className: "hidden w-full dark:block"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[300px] w-full space-y-6 px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 cursor-pointer",
          onClick: () => setCounter(counter + 1),
          children: "Click me"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Counter: ",
        counter
      ] })
    ] })
  ] }) });
}
function meta({}) {
  return [{
    title: "Cream"
  }, {
    name: "description",
    content: "Welcome to React Router!"
  }];
}
const home = withComponentProps(function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Welcome, {});
});
export {
  home as default,
  meta
};
