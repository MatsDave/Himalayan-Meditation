"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface NavbarProps {
  currentCountry: string
  onCountryChange: (country: string) => void
}

export default function Navbar({ currentCountry, onCountryChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Events", href: "/events" },
    { name: "Contact Us", href: "/contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">🏔️</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Himalayan Meditation
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Country Selector */}
          <div className="hidden md:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <span className="text-2xl">{currentCountry === "Australia" ? "🇦🇺" : "🇳🇿"}</span>
                  <span>{currentCountry}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => onCountryChange("Australia")}>
                  <span className="text-2xl mr-2">🇦🇺</span>
                  Australia
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onCountryChange("New Zealand")}>
                  <span className="text-2xl mr-2">🇳🇿</span>
                  New Zealand
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-6 mt-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-gray-700 hover:text-orange-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500 mb-2">Select Country:</p>
                  <div className="space-y-2">
                    <Button
                      variant={currentCountry === "Australia" ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => {
                        onCountryChange("Australia")
                        setIsOpen(false)
                      }}
                    >
                      <span className="text-2xl mr-2">🇦🇺</span>
                      Australia
                    </Button>
                    <Button
                      variant={currentCountry === "New Zealand" ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => {
                        onCountryChange("New Zealand")
                        setIsOpen(false)
                      }}
                    >
                      <span className="text-2xl mr-2">🇳🇿</span>
                      New Zealand
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
