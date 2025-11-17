import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

const supabase = createClient()

export interface User {
  id: string
  nome: string
  email: string
  telefone: string
  cpf: string
  endereco?: string
  created_at?: string
}

// Fetch all users
export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!supabase) {
        console.log("[v0] Supabase not configured")
        return []
      }

      const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("[v0] Error fetching users:", error)
        throw error
      }

      return data as User[]
    },
  })
}

// Create user
export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (user: Omit<User, "id" | "created_at">) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para salvar dados.")
        throw new Error("Supabase not configured")
      }

      const { data, error } = await supabase.from("users").insert([user]).select().single()

      if (error) {
        console.error("[v0] Error creating user:", error)
        throw error
      }

      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      toast.success("Cadastro realizado com sucesso!")
    },
    onError: (error) => {
      console.error("[v0] Create user error:", error)
      toast.error("Erro ao criar cadastro")
    },
  })
}

// Login user (simplified - just checks if email exists)
export function useLoginUser() {
  return useMutation({
    mutationFn: async ({ email }: { email: string }) => {
      if (!supabase) {
        toast.error("Supabase não configurado.")
        throw new Error("Supabase not configured")
      }

      const { data, error } = await supabase.from("users").select("*").eq("email", email).single()

      if (error) {
        console.error("[v0] Error logging in:", error)
        throw error
      }

      return data
    },
    onSuccess: (data) => {
      toast.success(`Bem-vindo, ${data.nome}!`)
    },
    onError: () => {
      toast.error("Email não encontrado. Por favor, cadastre-se primeiro.")
    },
  })
}
