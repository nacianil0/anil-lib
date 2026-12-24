import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-jetbrains",
});

/** For every element that stands in as <html>: the layout's, and the root error page's. */
export const fontVariables = `${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`;
