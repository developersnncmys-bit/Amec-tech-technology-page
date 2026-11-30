import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Preloader } from "@/components/Preloader";
import { MetaPixelRouteTracker } from "@/components/MetaPixelRouteTracker";

const META_PIXEL_ID = "1456640499993824";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AMEC Technology — Engineering Powertrain, Energy & Scalable Technologies",
  description:
    "AMEC Technology develops production-ready systems across electric mobility, renewable energy, and OEM engineering — bridging concepts and deployment through strong engineering fundamentals, validation, and scalable design.",
  icons: {
    icon: "/AMEC_SHIELD.png",
    shortcut: "/AMEC_SHIELD.png",
    apple: "/AMEC_SHIELD.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </head>
      <body className="bg-bg text-white antialiased">
        <Suspense fallback={null}>
          <MetaPixelRouteTracker />
        </Suspense>
        <Preloader />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
