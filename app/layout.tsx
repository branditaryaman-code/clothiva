import "./globals.css"
import Header from "./Header"
import Footer from "./Footer"
import type { Metadata } from "next"
import Script from "next/script"


// ✅ ADD THIS IMPORT
import { AuthProvider } from "@/context/AuthContext"

export const metadata: Metadata = {
  title: "Clothiva",
  description: "Clothiva – Modern Fashion Store",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/animate.css" />
        <link rel="stylesheet" href="/css/styles.css" />
        <link rel="stylesheet" href="/fonts/font-icons.css" />
        
      </head>

      <body>
        {/* ✅ AUTH PROVIDER WRAPS EVERYTHING */}
        <AuthProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </AuthProvider>

        {/* jQuery MUST be first */}
        <Script src="/js/jquery.min.js" strategy="beforeInteractive" />

        {/* Bootstrap */}
        <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />

        {/* Swiper */}
        <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />

        {/* Plugins */}
        <Script src="/js/wow.min.js" strategy="afterInteractive" />
        <Script src="/js/lazysize.min.js" strategy="afterInteractive" />

        {/* Theme initializer */}
        <Script src="/js/main.js" strategy="afterInteractive" />  
      </body>
    </html>
  )
}