"use client"

import { useState, useTransition, FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

export default function AdminLoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    startTransition(async () => {
      try {
        const response = await fetch("/api/admin-login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        })

        const payload = await response.json()
        if (!response.ok) {
          setError(payload?.error ?? "Não foi possível autenticar")
          return
        }

        router.replace("/admin")
      } catch (err) {
        console.error(err)
        setError("Erro inesperado. Tente novamente.")
      }
    })
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center px-4">
      <Card className="w-full max-w-md space-y-6 border border-[#2C3E50] bg-[#1A1A1A] px-6 py-10">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#9CA3AF]">Área Administrativa</p>
          <h1 className="text-3xl font-bold text-[#F5F1E8] mt-2">Entrar com usuário e senha</h1>
          <p className="text-sm text-[#9CA3AF] mt-1">Somente usuários autorizados podem acessar o painel.</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-red-600/70 bg-red-600/10 px-4 py-3 text-sm text-red-300">
            <AlertTriangle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <Label htmlFor="admin-username" className="text-[#F5F1E8]">
              Usuário
            </Label>
            <Input
              id="admin-username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="admin"
              className="bg-[#0F0F0F]/60 border-[#2C3E50] text-[#F5F1E8]"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="admin-password" className="text-[#F5F1E8]">
              Senha
            </Label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="bg-[#0F0F0F]/60 border-[#2C3E50] text-[#F5F1E8]"
            />
          </div>

          <Button type="submit" className="w-full bg-[#D4AF37] text-[#1A1A1A] hover:bg-[#B8941F]" disabled={isPending}>
            {isPending ? "Entrando..." : "Entrar"}
          </Button>
        </form>
      </Card>
    </div>
  )
}
