import { createTheme } from "@mantine/core";

export const theme = createTheme({
  // fontFamily: "Open Sans, sans-serif",
  // primaryColor: "red", // if no color chosen
  // autoContrast: true, // for change color text based on bg color
  // luminanceThreshold: 0.4, // related to autoContrast
  // primaryShade: 6, // default shade for primary color
  // primaryShade: { light: 6, dark: 8 }, // different shades for light and dark modes
  // defaultGradient: {
  //   from: "red",
  //   to: "blue",
  //   deg: 90,
  // }, // default gradient settings
  // defaultRadius: "md", // for components border-radius
  // defaultRadius: 0, // or "sm", "md", "lg", "xl"
  // other: {
  //   red: "red",
  //   primaryHeadingSize: 45,
  //   fontWeights: {
  //     bold: 700,
  //     extraBold: 900,
  //   },
  // }, // for custom values
  // colors:{
  //   // main: colorsTuple("#007e93"),
  // },

  // /////////////////////////////////////

  defaultGradient: {
    from: "#7853c1",
    to: "#3f2377ff",
    deg: 45,
  },
  autoContrast: true,
  luminanceThreshold: 0.4,
  defaultRadius: "sm",
  colors: {
    main: [
      "#f4efff",
      "#dcd2f0",
      "#c5b5e4",
      "#a48cd5",
      "#8969c9",
      "#7853c1",
      "#7048bf", // light
      "#5f39a8", // hover
      "#543297", // dark
      "#482a86",
    ],
    "main-light": [
      "#F0ECF8",
      "#F0ECF8",
      "#F0ECF8",
      "#F0ECF8",
      "#F0ECF8",
      "#F0ECF8",
      "#F0ECF8", // light
      "#F0ECF8", // hover
      "#302A3B", // dark
      "#302A3B",
    ],
    error: [
      "#ffe8e9",
      "#ffd1d1",
      "#fba0a0",
      "#f76d6d",
      "#f44141",
      "#f22625",
      "#f21616", // light
      "#d8070b", // hover
      "#c10007", // dark
      "#a90003",
    ],
    success: [
      "#e6ffee",
      "#d3f9e0",
      "#a8f2c0",
      "#7aea9f",
      "#54e382",
      "#3bdf70",
      "#20e361ff", // light
      "#1bc455", // hover
      "#0bae4a", // dark
      "#00973c",
    ],
    warning: [
      "#fffee1",
      "#fdfacd",
      "#f9f59f",
      "#f6ef6c",
      "#f3ea41",
      "#f2e82e",
      "#f1e612", // light
      "#d6cc00", // hover
      "#bdb500", // dark
      "#a39c00",
    ],
    black2: [
      "#f5f5f5",
      "#e7e7e7",
      "#cdcdcd",
      "#b2b2b2",
      "#9a9a9a",
      "#8b8b8b",
      "#777777ff", // light
      "#717171", // hover
      "#4d4c4cff", // dark
      "#000000",
    ],
  },
});
