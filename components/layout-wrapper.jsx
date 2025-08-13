"use client"

import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { MenuIcon } from "lucide-react"
import { SidebarNav } from "./sidebar-nav"

export function LayoutWrapper({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-white dark:bg-gray-900 p-4">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-50">Menú</h2>
        <SidebarNav className="flex-1" />
      </aside>

      {/* Mobile Header and Sidebar */}
      <header className="md:hidden w-full bg-white dark:bg-gray-900 p-4 flex items-center justify-between border-b">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">OKR Project</h1>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <MenuIcon className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 bg-white dark:bg-gray-900 p-4">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-50">Menú</h2>
            <SidebarNav className="flex-1" />
          </SheetContent>
        </Sheet>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8 pt-4 md:pt-8">{children}</main>
    </div>
  )
}
