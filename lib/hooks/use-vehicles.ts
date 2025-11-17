import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import type { Vehicle } from "@/lib/vehicle-data"
import { vehicles as mockVehicles } from "@/lib/vehicle-data"
import { mapVehicleFromDb, mapVehicleToDb, type DbVehicle } from "@/lib/vehicle-mapper"

const supabase = createClient()

const generateVehicleId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2, 11)
}

const DEFAULT_VEHICLE_VALUES: Omit<Vehicle, "id"> = {
  brand: "",
  model: "",
  version: "",
  year: new Date().getFullYear(),
  price: 0,
  promotionalPrice: undefined,
  showPromotionalPrice: true,
  costPrice: undefined,
  mileage: 0,
  fuel: "",
  transmission: "",
  color: "",
  engine: "",
  power: "",
  torque: "",
  acceleration: "",
  topSpeed: "",
  description: "",
  features: [],
  images: [],
  status: "disponivel",
  isNew: true,
  location: "",
  whatsappNumber: "",
  phoneNumber: "",
  soldDate: undefined,
  soldPrice: undefined,
  created_at: undefined,
  updated_at: undefined,
}

function applyVehicleDefaults(vehicle: Partial<Vehicle>): Omit<Vehicle, "id"> {
  const withDefaults = {
    ...DEFAULT_VEHICLE_VALUES,
    features: [...DEFAULT_VEHICLE_VALUES.features],
    images: [...DEFAULT_VEHICLE_VALUES.images],
  }
  Object.entries(vehicle).forEach(([key, value]) => {
    if (value !== undefined) {
      ;(withDefaults as any)[key] = value
    }
  })
  return withDefaults
}

// Fetch all vehicles
export function useVehicles(filters?: { status?: string; brand?: string; search?: string }) {
  return useQuery({
    queryKey: ["vehicles", filters],
    queryFn: async () => {
      // Use mock data if Supabase is not configured
      if (!supabase) {
        console.log("[v0] Using mock vehicle data")
        let filtered = [...mockVehicles]

        // Apply filters to mock data
        if (filters?.status && filters.status !== "all") {
          filtered = filtered.filter((v) => v.status === filters.status)
        }
        const brandFilter = filters?.brand
        if (brandFilter && brandFilter !== "all") {
          filtered = filtered.filter(
            (v) => (v.brand || "").toLowerCase() === brandFilter.toLowerCase()
          )
        }
        if (filters?.search) {
          const search = filters.search.toLowerCase()
          filtered = filtered.filter((v) => {
            const modelMatch = v.model?.toLowerCase().includes(search) ?? false
            const brandMatch = v.brand?.toLowerCase().includes(search) ?? false
            const versionMatch = v.version ? v.version.toLowerCase().includes(search) : false
            return modelMatch || brandMatch || versionMatch
          })
        }

        return filtered
      }

      let query = supabase.from("vehicles").select("*").order("created_at", { ascending: false })

      // Apply filters
      if (filters?.status && filters.status !== "all") {
        query = query.eq("status", filters.status)
      }
      if (filters?.brand && filters.brand !== "all") {
        query = query.eq("brand", filters.brand)
      }
      if (filters?.search) {
        query = query.or(
          `model.ilike.%${filters.search}%,brand.ilike.%${filters.search}%,version.ilike.%${filters.search}%`,
        )
      }

      const { data, error } = await query

      if (error) {
        console.error("[v0] Error fetching vehicles:", error)
        throw error
      }

      return (data as DbVehicle[]).map(mapVehicleFromDb)
    },
  })
}

// Fetch single vehicle
export function useVehicle(id?: string) {
  return useQuery({
    queryKey: ["vehicle", id],
    queryFn: async () => {
      if (!id) {
        return null
      }
      // Use mock data if Supabase is not configured
      if (!supabase) {
        return mockVehicles.find((v) => v.id === id) || null
      }

      const { data, error } = await supabase.from("vehicles").select("*").eq("id", id).single()

      if (error) {
        console.error("[v0] Error fetching vehicle:", error)
        throw error
      }

      return mapVehicleFromDb(data as DbVehicle)
    },
    enabled: !!id,
  })
}

// Create vehicle
export function useCreateVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (vehicle: Omit<Vehicle, "id">) => {
      const defaultedVehicle = applyVehicleDefaults(vehicle)

      if (!supabase) {
        const fallbackVehicle: Vehicle = { id: generateVehicleId(), ...defaultedVehicle }
        mockVehicles.unshift(fallbackVehicle)
        return fallbackVehicle
      }

      const payload = mapVehicleToDb(defaultedVehicle)
      const { data, error } = await supabase.from("vehicles").insert([payload]).select().single()

      if (error) {
        console.error("[v0] Error creating vehicle:", error)
        throw error
      }

      return mapVehicleFromDb(data as DbVehicle)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] })
      toast.success("Veículo criado com sucesso!")
    },
    onError: (error) => {
      console.error("[v0] Create vehicle error:", error)
      toast.error("Erro ao criar veículo")
    },
  })
}

// Update vehicle
export function useUpdateVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...vehicle }: Partial<Vehicle> & { id: string }) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para salvar dados.")
        throw new Error("Supabase not configured")
      }

      console.log("[v0] Updating vehicle:", id, vehicle)

      // Remove undefined values and clean the data
      const dbData = mapVehicleToDb(vehicle)
      const cleanData = Object.fromEntries(Object.entries(dbData).filter(([_, v]) => v !== undefined))

      const { data, error } = await supabase.from("vehicles").update(cleanData).eq("id", id).select()

      if (error) {
        console.error("[v0] Error updating vehicle:", error)
        throw error
      }

      // Return the first item if array, or the data itself
      const row = Array.isArray(data) ? data[0] : data
      return row ? mapVehicleFromDb(row as DbVehicle) : row
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] })
      if (data?.id) {
        queryClient.invalidateQueries({ queryKey: ["vehicle", data.id] })
      }
      toast.success("Veículo atualizado com sucesso!")
    },
    onError: (error: any) => {
      console.error("[v0] Update vehicle error:", error)
      toast.error(`Erro ao atualizar veículo: ${error.message || "Erro desconhecido"}`)
    },
  })
}

// Delete vehicle
export function useDeleteVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para salvar dados.")
        throw new Error("Supabase not configured")
      }

      const { error } = await supabase.from("vehicles").delete().eq("id", id)

      if (error) {
        console.error("[v0] Error deleting vehicle:", error)
        throw error
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] })
      toast.success("Veículo excluído com sucesso!")
    },
    onError: (error) => {
      console.error("[v0] Delete vehicle error:", error)
      toast.error("Erro ao excluir veículo")
    },
  })
}

// Upload image to Supabase Storage
export function useUploadImage() {
  return useMutation({
    mutationFn: async (file: File) => {
      if (!supabase) {
        toast.error("Supabase não configurado. Configure as credenciais para fazer upload.")
        throw new Error("Supabase not configured")
      }

      const fileExt = file.name.split(".").pop()
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage.from("vehicle-images").upload(filePath, file)

      if (uploadError) {
        console.error("[v0] Error uploading image:", uploadError)
        throw uploadError
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("vehicle-images").getPublicUrl(filePath)

      return publicUrl
    },
    onError: (error) => {
      console.error("[v0] Upload image error:", error)
      toast.error("Erro ao fazer upload da imagem")
    },
  })
}
