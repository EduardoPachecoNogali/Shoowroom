"use client"

import { Search, Heart, User, Menu, Shield, Package, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import Link from "next/link"
import { UserAuthDialog } from "./user-auth-dialog"
import { useUser, useSignOut } from "@/lib/hooks/use-auth"
import { useFavorites } from "@/lib/hooks/use-favorites"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { FavoritesDialog } from "./favorites-dialog"

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
  const { data: user } = useUser()
  const { data: favorites = [] } = useFavorites()
  const signOut = useSignOut()

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A1A]/95 backdrop-blur-xl border-b border-[#2C3E50]/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8">
              <Link href="/">
                <h1 className="text-2xl font-bold text-[#F5F1E8] tracking-tight">
                  PRESTIGE<span className="text-[#D4AF37]">AUTO</span>
                </h1>
              </Link>

              <nav className="hidden md:flex items-center gap-6">
                <Link href="/" className="text-sm font-medium text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors">
                  Showroom
                </Link>
                <Link
                  href="/estoque"
                  className="text-sm font-medium text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors flex items-center gap-2"
                >
                  <Package className="h-4 w-4" />
                  Estoque
                </Link>
                <Link
                  href="/admin"
                  className="text-sm font-medium text-[#F5F1E8]/80 hover:text-[#D4AF37] transition-colors flex items-center gap-2"
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              {isSearchOpen ? (
                <div className="hidden md:block">
                  <Input
                    type="search"
                    placeholder="Buscar veículos..."
                    className="w-64 bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40 focus:border-[#D4AF37]"
                    autoFocus
                    onBlur={() => setIsSearchOpen(false)}
                  />
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <Search className="h-5 w-5" />
                </Button>
              )}

              <Button
                variant="ghost"
                size="icon"
                className="text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30 relative"
                onClick={() => {
                  if (!user) {
                    setIsAuthDialogOpen(true)
                  } else {
                    setIsFavoritesOpen(true)
                  }
                }}
              >
                <Heart className="h-5 w-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Button>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30"
                    >
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-[#1A1A1A] border-[#2C3E50]" align="end">
                    <div className="px-2 py-1.5 text-sm text-[#F5F1E8]">
                      <p className="font-medium">{user.user_metadata.name || "Usuário"}</p>
                      <p className="text-xs text-[#9CA3AF]">{user.email}</p>
                    </div>
                    <DropdownMenuSeparator className="bg-[#2C3E50]" />
                    <DropdownMenuItem
                      className="text-[#F5F1E8] focus:bg-[#2C3E50]/30 focus:text-[#F5F1E8] cursor-pointer"
                      onClick={() => signOut.mutate()}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Sair
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30"
                  onClick={() => setIsAuthDialogOpen(true)}
                >
                  <User className="h-5 w-5" />
                </Button>
              )}

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-[#F5F1E8]/60 hover:text-[#F5F1E8] hover:bg-[#2C3E50]/30"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <UserAuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
      <FavoritesDialog open={isFavoritesOpen} onOpenChange={setIsFavoritesOpen} />
    </>
  )
}
