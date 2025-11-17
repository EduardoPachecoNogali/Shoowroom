import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

const supabase = createClient()

export interface Marca {
  id: string
  name: string
  logo_url?: string
  description?: string
  country?: string
  website?: string
  active: boolean
  created_at?: string
  updated_at?: string
}

const mockBrands: Marca[] = [
  {
    id: "1",
    name: "Aston Martin",
    logo_url: "/aston-martin-logo.jpg",
    description: "Fabricante britânico de carros esportivos de luxo",
    country: "Reino Unido",
    website: "https://www.astonmartin.com",
    active: true,
  },
  {
    id: "2",
    name: "Ferrari",
    logo_url: "/prancing-horse-logo.png",
    description: "Fabricante italiano de carros esportivos de alto desempenho",
    country: "Itália",
    website: "https://www.ferrari.com",
    active: true,
  },
  {
    id: "3",
    name: "Lamborghini",
    logo_url: "/lamborghini-logo.png",
    description: "Fabricante italiano de supercarros de luxo",
    country: "Itália",
    website: "https://www.lamborghini.com",
    active: true,
  },
  {
    id: "4",
    name: "Porsche",
    logo_url: "/porsche-logo.png",
    description: "Fabricante alemão de carros esportivos premium",
    country: "Alemanha",
    website: "https://www.porsche.com",
    active: true,
  },
]

// Fetch all brands
export function useBrands() {
  return useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      // Use mock data if Supabase is not configured
      if (!supabase) {
        console.log("[v0] Using mock brand data")
        return mockBrands
      }

      const { data, error } = await supabase.from("marcas").select("*").order("name", { ascending: true })

      if (error) {
        console.error("[v0] Error fetching brands:", error)
        throw error
      }

      return data as Marca[]
    },
  })
}

// Create brand
export function useCreateBrand() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (brand: Omit<Marca, "id" | "created_at" | "updated_at">) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para salvar dados.")
        throw new Error("Supabase not configured")
      }

      const { data, error } = await supabase.from("marcas").insert([brand]).select().single()

      if (error) {
        console.error("[v0] Error creating brand:", error)
        throw error
      }

      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] })
      toast.success("Marca criada com sucesso!")
    },
    onError: (error) => {
      console.error("[v0] Create brand error:", error)
      toast.error("Erro ao criar marca")
    },
  })
}

// Update brand
export function useUpdateBrand() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...brand }: Partial<Marca> & { id: string }) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para salvar dados.")
        throw new Error("Supabase not configured")
      }

      const { data, error } = await supabase.from("marcas").update(brand).eq("id", id).select().single()

      if (error) {
        console.error("[v0] Error updating brand:", error)
        throw error
      }

      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] })
      toast.success("Marca atualizada com sucesso!")
    },
    onError: (error) => {
      console.error("[v0] Update brand error:", error)
      toast.error("Erro ao atualizar marca")
    },
  })
}

// Delete brand
export function useDeleteBrand() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para salvar dados.")
        throw new Error("Supabase not configured")
      }

      const { error } = await supabase.from("marcas").delete().eq("id", id)

      if (error) {
        console.error("[v0] Error deleting brand:", error)
        throw error
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] })
      toast.success("Marca excluída com sucesso!")
    },
    onError: (error) => {
      console.error("[v0] Delete brand error:", error)
      toast.error("Erro ao excluir marca")
    },
  })
}
