"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, X, ImageIcon } from "lucide-react"
import { Label } from "@/components/ui/label"
import { useVehicleForm } from "@/components/admin/vehicle-form-drawer"
import { createBrowserClient } from "@/lib/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export function VehicleImages() {
  const { formData, updateFormData } = useVehicleForm()
  const { toast } = useToast()
  const [uploading, setUploading] = useState(false)
  const images = formData.images || []

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const supabase = createBrowserClient()
    if (!supabase) {
      throw new Error("Supabase client not configured")
    }
    const uploadedUrls: string[] = []

    try {
      for (const file of Array.from(files)) {
        const fileExt = file.name.split(".").pop()
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `vehicles/${fileName}`

        const { data, error } = await supabase.storage.from("vehicle-images").upload(filePath, file)

        if (error) throw error

        const {
          data: { publicUrl },
        } = supabase.storage.from("vehicle-images").getPublicUrl(filePath)

        uploadedUrls.push(publicUrl)
      }

      updateFormData({ images: [...images, ...uploadedUrls] })
      toast({
        title: "Imagens enviadas",
        description: `${uploadedUrls.length} imagem(ns) adicionada(s) com sucesso.`,
      })
    } catch (error) {
      console.error("Error uploading images:", error)
      toast({
        title: "Erro ao enviar imagens",
        description: "Ocorreu um erro ao fazer upload das imagens. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  const removeImage = (index: number) => {
    updateFormData({ images: images.filter((_, i) => i !== index) })
  }

  return (
    <Card className="bg-[#2C3E50]/30 border-[#2C3E50]/50 p-6 space-y-4">
      <div className="space-y-2">
        <Label className="text-[#F5F1E8]">Imagens do Veículo</Label>
        <p className="text-sm text-[#9CA3AF]">Adicione de 3 a 4 imagens de alta qualidade do veículo</p>
      </div>

      {/* Upload Area */}
      <div className="border-2 border-dashed border-[#2C3E50] rounded-lg p-8 text-center hover:border-[#D4AF37]/50 transition-colors">
        <input
          type="file"
          id="image-upload"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
          disabled={uploading}
          className="hidden"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="flex flex-col items-center gap-3">
            <div className="p-4 bg-[#1A1A1A] rounded-full">
              <Upload className="h-8 w-8 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-[#F5F1E8] font-medium">{uploading ? "Enviando..." : "Clique para fazer upload"}</p>
              <p className="text-sm text-[#9CA3AF] mt-1">ou arraste e solte as imagens aqui</p>
            </div>
            <p className="text-xs text-[#9CA3AF]">PNG, JPG ou WEBP (máx. 5MB cada)</p>
          </div>
        </label>
      </div>

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative group aspect-video rounded-lg overflow-hidden bg-[#1A1A1A]">
              <img
                src={image || "/placeholder.svg"}
                alt={`Preview ${index + 1}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeImage(index)}
                  className="bg-red-500 hover:bg-red-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {index === 0 && (
                <div className="absolute top-2 left-2 bg-[#D4AF37] text-[#1A1A1A] text-xs px-2 py-1 rounded font-semibold">
                  Principal
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {images.length === 0 && (
        <div className="text-center py-8">
          <ImageIcon className="h-12 w-12 text-[#2C3E50] mx-auto mb-3" />
          <p className="text-[#9CA3AF] text-sm">Nenhuma imagem adicionada ainda</p>
        </div>
      )}
    </Card>
  )
}
