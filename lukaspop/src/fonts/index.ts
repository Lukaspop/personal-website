import localFont from "next/font/local";

// Saved in the project, so a deployment does not depend on Google Fonts being reachable.
// The letters outside of Western Europe (ě, š, č, ř, ž…) are in their own files, as Google serves
// them, and the browser downloads those only when a page uses them.

const outfit = localFont({
  src: "./outfit-latin.woff2",
  weight: "400 800",
  variable: "--font-outfit",
});

const outfitExt = localFont({
  src: "./outfit-latin-ext.woff2",
  weight: "400 800",
  variable: "--font-outfit-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const poppins = localFont({
  src: [
    { path: "./poppins-600-latin.woff2", weight: "600" },
    { path: "./poppins-700-latin.woff2", weight: "700" },
    { path: "./poppins-800-latin.woff2", weight: "800" },
  ],
  variable: "--font-poppins",
});

const poppinsExt = localFont({
  src: [
    { path: "./poppins-600-latin-ext.woff2", weight: "600" },
    { path: "./poppins-700-latin-ext.woff2", weight: "700" },
    { path: "./poppins-800-latin-ext.woff2", weight: "800" },
  ],
  variable: "--font-poppins-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

/** Classes for <html>, the variables are used in globals.css. */
export const fontVariables = [outfitExt, outfit, poppinsExt, poppins]
  .map((font) => font.variable)
  .join(" ");
