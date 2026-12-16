import * as React from "react";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import { ChakraProvider } from "@chakra-ui/react";
import { appWithTranslation } from "next-i18next/pages";

import system from "../src/theme";
import Toaster from "../src/components/Toaster";
import CookieBanner from "../src/components/CookieBanner";
import "../styles.css";

// Self-hosted variable font: no request to fonts.googleapis.com / fonts.gstatic.com
// and no render-blocking external stylesheet. The CSS variable is consumed by
// the `fonts.heading` / `fonts.body` tokens in src/theme.ts.
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

function MyApp({ Component, pageProps }: AppProps) {
  // Portals (Drawer, Toaster) mount on <body>, outside the wrapper below, so
  // the font variable is mirrored onto <html> once the app is interactive.
  React.useEffect(() => {
    document.documentElement.classList.add(inter.variable);
  }, []);

  return (
    <ChakraProvider value={system}>
      <div className={`${inter.variable} ${inter.className}`}>
        <Component {...pageProps} />
      </div>
      <Toaster />
      <CookieBanner />
    </ChakraProvider>
  );
}

export default appWithTranslation(MyApp);
