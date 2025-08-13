"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

export function SidebarNav({ className }) {
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/", label: "Línea de Tiempo" }, // Home page
    { href: "/okrs", label: "OKRs" }, // Separated OKRs
    { href: "/register", label: "Login" }, // New KRs section
    { href: "/login", label: "Register" }, // New KRs section
  ]

  return (
    <nav className={cn("flex flex-col space-y-1", className)}>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button variant={pathname === item.href ? "secondary" : "ghost"} className="w-full justify-start">
            {item.label}
          </Button>
        </Link>
      ))}
    </nav>
  )
}
