
import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { SectionProvider } from "./context/SectionContext"
import "./globals.css"

const SITE_URL = "https://pavel-ahmmed-hridoy.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Pavel Ahmmed Hridoy | Frontend Developer",
    template: "%s | Pavel Ahmmed Hridoy",
  },

  description:
    "Pavel Ahmmed Hridoy is a frontend developer and framework developer building modern web applications, developer tools, and digital experiences.",

  applicationName: "Pavel Ahmmed Hridoy",

  authors: [
    {
      name: "Pavel Ahmmed Hridoy",
      url: SITE_URL,
    },
  ],

  creator: "Pavel Ahmmed Hridoy",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "HfBFAq1qjAyGOo7ySnQZ7pnsEp0ZAAdSJ3pGzK0QHl0",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/Logo.jpeg",
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Pavel Ahmmed Hridoy | Frontend Developer",
    description:
      "Explore my projects, development work, frameworks and digital experiences.",
    siteName: "Pavel Ahmmed Hridoy",
    images: [
      {
        url: "/Logo.jpeg",
        width: 512,
        height: 512,
        alt: "Pavel Ahmmed Hridoy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pavel Ahmmed Hridoy | Frontend Developer",
    description: "Frontend developer and framework developer.",
    images: ["/Logo.jpeg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <meta name="google-site-verification" content="LCgjUBWB-RFhmwmCp3BTPplQ6oiogSfRuTmrutzrtdM" />
      <body className="font-sans antialiased">
        <SectionProvider>{children}</SectionProvider>
      </body>
    </html>
  )
}
