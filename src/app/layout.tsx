import type { Metadata } from "next"
import { Fraunces, Geist_Mono, Manrope } from "next/font/google"

import { site } from "@/lib/site-data"

import "./globals.css"

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

const headingFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
})

const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.description,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.description,
    siteName: site.name,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description: site.description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} ${monoFont.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
