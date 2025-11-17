"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { useUser } from "./use-auth"

const supabase = createClient()

export interface Favorite {
  id: string
  user_id: string
  vehicle_id: string
  created_at: string
}

// Get user's favorites
export function useFavorites() {
  const { data: user } = useUser()

  return useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      if (!supabase || !user) return []

      const { data, error } = await supabase
        .from("favorites")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      return data as Favorite[]
    },
    enabled: !!user,
  })
}

// Check if vehicle is favorited
export function useIsFavorite(vehicleId: string) {
  const { data: favorites = [] } = useFavorites()
  return favorites.some((f) => f.vehicle_id === vehicleId)
}

// Toggle favorite
export function useToggleFavorite() {
  const queryClient = useQueryClient()
  const { data: user } = useUser()

  return useMutation({
    mutationFn: async ({ vehicleId, isFavorited }: { vehicleId: string; isFavorited: boolean }) => {
      if (!supabase || !user) {
        toast.error("Faça login para favoritar veículos")
        throw new Error("User not authenticated")
      }

      if (isFavorited) {
        // Remove favorite
        const { error } = await supabase.from("favorites").delete().eq("user_id", user.id).eq("vehicle_id", vehicleId)

        if (error) throw error
      } else {
        // Add favorite
        const { error } = await supabase.from("favorites").insert([
          {
            user_id: user.id,
            vehicle_id: vehicleId,
          },
        ])

        if (error) throw error
      }
    },
    onSuccess: (_, { isFavorited }) => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] })
      toast.success(isFavorited ? "Removido dos favoritos" : "Adicionado aos favoritos")
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao atualizar favoritos")
    },
  })
}
