import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import { appConfig } from "@/config/app";
import { AppProvider } from "@/components/providers/AppProvider";
import { PlayerProvider } from "@/components/providers/PlayerProvider";

import "./globals.css";

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${appConfig.name} — Live radio, everywhere`,
    template: `%s · ${appConfig.name}`,
  },
  description: appConfig.tagline,
  applicationName: appConfig.name,
};

export const viewport: Viewport = {
  themeColor: "#6a6cf1",
  width: "device-width",
  initialScale: 1,
};

/**
 * Applies the stored theme before first paint so a dark-mode user never sees
 * a white flash. Kept inline and tiny; it runs ahead of hydration.
 */
const themeScript = `(function(){try{var t=JSON.parse(localStorage.getItem('${"e-radio:theme"}'));if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `suppressHydrationWarning`: the inline script above stamps `data-theme`
    // before React hydrates, so the attribute legitimately differs from SSR.
    <html
      lang="en"
      className={`${display.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppProvider>
          <PlayerProvider>{children}</PlayerProvider>
        </AppProvider>
      </body>
    </html>
  );
}
