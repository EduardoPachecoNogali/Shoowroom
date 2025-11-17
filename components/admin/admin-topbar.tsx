"use client"

import { Search, LayoutDashboard, Car, Tag, ArrowLeft } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useTransition } from "react"

export function AdminTopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isLoggingOut, startTransition] = useTransition()

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/vehicles", label: "Veículos", icon: Car },
    { href: "/admin/brands", label: "Marcas", icon: Tag },
  ]

  const handleLogout = () => {
    startTransition(async () => {
      await fetch("/api/admin-logout", { method: "POST" })
      router.replace("/admin/login")
    })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#2C3E50]/30 bg-[#1A1A1A]/95 backdrop-blur-xl">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center gap-6">
          <Link href="/">
            <Button
              variant="ghost"
              size="icon"
              className="text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>

          {/* Logo */}
          <Link href="/admin" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#B8941F]">
              <Car className="h-5 w-5 text-[#1A1A1A]" />
            </div>
            <span className="text-lg font-bold text-[#F5F1E8]">
              Admin <span className="text-[#D4AF37]">Panel</span>
            </span>
          </Link>

          {/* Navigation Buttons */}
          <nav className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={
                      isActive
                        ? "bg-[#D4AF37] text-[#1A1A1A] hover:bg-[#B8941F]"
                        : "text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30"
                    }
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </nav>

          {/* Search */}
          <div className="ml-auto flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5F1E8]/40" />
              <Input
                placeholder="Buscar veículos, marcas..."
                className="pl-10 bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40 focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <Button
            variant="ghost"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-[#F5F1E8]/70 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/40"
          >
            {isLoggingOut ? "Saindo..." : "Sair"}
          </Button>
        </div>
      </div>
    </header>
  )
}
