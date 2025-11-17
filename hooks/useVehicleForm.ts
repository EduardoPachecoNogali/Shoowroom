"use client"

import { useContext } from "react"
import { VehicleFormContext } from "@/components/admin/vehicle-form-drawer"

export function useVehicleForm() {
  const context = useContext(VehicleFormContext)

  if (!context) {
    throw new Error("useVehicleForm must be used within VehicleFormProvider")
  }

  return context
}
