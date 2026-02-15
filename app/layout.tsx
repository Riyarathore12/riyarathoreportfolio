import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Riya Rathore | Portfolio",
  description:
    "Integrated M.Tech Student at VIT Bhopal. Professional portfolio showcasing projects in AI, Data Analytics, and Full-Stack Development.",
  keywords: ["Riya Rathore", "VIT Bhopal", "Data Scientist", "Python Developer", "Portfolio"],
  authors: [{ name: "Riya Rathore" }],
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
}
import { ThemeProvider } from "@/components/theme-provider"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning> 
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}