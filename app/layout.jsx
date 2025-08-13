import { Inter } from "next/font/google"
import "./globals.css"
import { LayoutWrapper } from "@/components/layout-wrapper" // Import the new wrapper

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "OKR Project",
  description: "Gestión de Proyectos y OKRs",
    generator: 'v0.dev'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LayoutWrapper>
          {" "}
          {/* Wrap children with LayoutWrapper */}
          {children}
        </LayoutWrapper>
      </body>
    </html>
  )
}
