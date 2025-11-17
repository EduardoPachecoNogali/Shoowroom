"use client"

import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSignUp, useSignIn } from "@/lib/hooks/use-auth"

interface UserAuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UserAuthDialog({ open, onOpenChange }: UserAuthDialogProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login")
  const signUp = useSignUp()
  const signIn = useSignIn()

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    signUp.mutate(
      {
        name: formData.get("nome") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
      {
        onSuccess: () => {
          onOpenChange(false)
        },
      },
    )
  }

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    signIn.mutate(
      {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
      {
        onSuccess: () => {
          onOpenChange(false)
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#1A1A1A] border-[#2C3E50] sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#F5F1E8]">Área do Cliente</DialogTitle>
          <DialogDescription className="text-[#9CA3AF]">
            Faça login ou crie sua conta para acessar recursos exclusivos
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "login" | "register")}>
          <TabsList className="grid w-full grid-cols-2 bg-[#2C3E50]/30">
            <TabsTrigger value="login" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]">
              Login
            </TabsTrigger>
            <TabsTrigger
              value="register"
              className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
            >
              Cadastro
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-[#F5F1E8]">
                  Email
                </Label>
                <Input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className="bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-[#F5F1E8]">
                  Senha
                </Label>
                <Input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
                />
              </div>

              <Button
                type="submit"
                disabled={signIn.isPending}
                className="w-full bg-[#D4AF37] hover:bg-[#C19B2F] text-[#1A1A1A] font-semibold"
              >
                {signIn.isPending ? "Entrando..." : "Entrar"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="register" className="space-y-4">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-[#F5F1E8]">
                  Nome Completo *
                </Label>
                <Input
                  id="nome"
                  name="nome"
                  required
                  placeholder="João Silva"
                  className="bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#F5F1E8]">
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className="bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#F5F1E8]">
                  Senha *
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  className="bg-[#2C3E50]/30 border-[#2C3E50]/50 text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
                />
                <p className="text-xs text-[#9CA3AF]">Mínimo 6 caracteres</p>
              </div>

              <Button
                type="submit"
                disabled={signUp.isPending}
                className="w-full bg-[#D4AF37] hover:bg-[#C19B2F] text-[#1A1A1A] font-semibold"
              >
                {signUp.isPending ? "Criando conta..." : "Criar Conta"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
