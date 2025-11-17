"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

const supabase = createClient()

// Get current user
export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      if (!supabase) return null

      const {
        data: { user },
      } = await supabase.auth.getUser()
      return user
    },
  })
}

// Sign up with email and password
export function useSignUp() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ email, password, name }: { email: string; password: string; name: string }) => {
      if (!supabase) {
        toast.error("Supabase não configurado")
        throw new Error("Supabase not configured")
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      })

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] })
      toast.success("Conta criada com sucesso! Verifique seu email.")
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao criar conta")
    },
  })
}

// Sign in with email and password
export function useSignIn() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      if (!supabase) {
        toast.error("Supabase não configurado")
        throw new Error("Supabase not configured")
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error
      return data
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["user"] })
      toast.success(`Bem-vindo, ${data.user.user_metadata.name || data.user.email}!`)
    },
    onError: (error: any) => {
      toast.error(error.message || "Email ou senha incorretos")
    },
  })
}

// Sign out
export function useSignOut() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      if (!supabase) throw new Error("Supabase not configured")

      const { error } = await supabase.auth.signOut()
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] })
      toast.success("Logout realizado com sucesso")
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao fazer logout")
    },
  })
}
