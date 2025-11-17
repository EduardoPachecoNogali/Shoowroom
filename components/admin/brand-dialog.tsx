"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Upload, X } from "lucide-react"
import { useCreateBrand, useUpdateBrand } from "@/lib/hooks/use-brands"
import type { Marca } from "@/lib/hooks/use-brands"
import { createBrowserClient } from "@/lib/supabase/client"
import { useToast } from "@/hooks/use-toast"

interface Brand {
  id: string
  nome: string
  logo: string
  pais: string
  anoFundacao: number
  veiculosAtivos: number
  description?: string
  website?: string
  active?: boolean
}

interface BrandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  brand: Brand | null
}

export function BrandDialog({ open, onOpenChange, brand }: BrandDialogProps) {
  const { toast } = useToast()
  const createBrand = useCreateBrand()
  const updateBrand = useUpdateBrand()

  const [logoPreview, setLogoPreview] = useState<string | null>(brand?.logo || null)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    nome: brand?.nome || "",
    pais: brand?.pais || "",
    anoFundacao: brand?.anoFundacao || new Date().getFullYear(),
  })

  useEffect(() => {
    if (brand) {
      setFormData({
        nome: brand.nome,
        pais: brand.pais,
        anoFundacao: brand.anoFundacao,
      })
      setLogoPreview(brand.logo)
    }
  }, [brand])

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = async () => {
    setUploading(true)
    let logoUrl = brand?.logo || ""

    try {
      // Upload logo if a new file was selected
      if (logoFile) {
        const supabase = createBrowserClient()
        if (!supabase) {
          throw new Error("Supabase client not configured")
        }
        const fileExt = logoFile.name.split(".").pop()
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `brands/${fileName}`

        const { error: uploadError } = await supabase.storage.from("vehicle-images").upload(filePath, logoFile)

        if (uploadError) throw uploadError

        const {
          data: { publicUrl },
        } = supabase.storage.from("vehicle-images").getPublicUrl(filePath)

        logoUrl = publicUrl
      }

      const supabaseBrandData: Omit<Marca, "id" | "created_at" | "updated_at"> = {
        name: formData.nome,
        logo_url: logoUrl,
        country: formData.pais,
        active: brand?.active ?? true,
        description: brand?.description,
        website: brand?.website,
      }

      if (brand) {
        await updateBrand.mutateAsync({ id: brand.id, ...supabaseBrandData })
      } else {
        await createBrand.mutateAsync(supabaseBrandData)
      }

      onOpenChange(false)
      setFormData({ nome: "", pais: "", anoFundacao: new Date().getFullYear() })
      setLogoPreview(null)
      setLogoFile(null)
    } catch (error) {
      console.error("Error saving brand:", error)
      toast({
        title: "Erro ao salvar marca",
        description: "Ocorreu um erro ao salvar a marca. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#1A1A1A] border-[#2C3E50] sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#F5F1E8]">{brand ? "Editar Marca" : "Adicionar Nova Marca"}</DialogTitle>
          <DialogDescription className="text-[#9CA3AF]">
            {brand ? "Atualize as informações da marca" : "Preencha os dados da nova marca"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Logo Upload */}
          <div className="space-y-2">
            <Label className="text-[#F5F1E8]">Logo da Marca</Label>
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-[#2C3E50]/30 flex items-center justify-center overflow-hidden">
                {logoPreview ? (
                  <img
                    src={logoPreview || "/placeholder.svg"}
                    alt="Logo preview"
                    className="h-16 w-16 object-contain"
                  />
                ) : (
                  <Upload className="h-8 w-8 text-[#9CA3AF]" />
                )}
              </div>
              <div className="flex-1">
                <input type="file" id="logo-upload" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                <label htmlFor="logo-upload">
                  <Button variant="outline" className="border-[#2C3E50] text-[#F5F1E8] bg-transparent" asChild>
                    <span className="cursor-pointer">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Logo
                    </span>
                  </Button>
                </label>
                {logoPreview && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setLogoPreview(null)
                      setLogoFile(null)
                    }}
                    className="ml-2 text-[#9CA3AF]"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Brand Name */}
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-[#F5F1E8]">
              Nome da Marca *
            </Label>
            <Input
              id="nome"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              placeholder="Ex: Aston Martin"
              className="bg-[#2C3E50]/30 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
            />
          </div>

          {/* Country */}
          <div className="space-y-2">
            <Label htmlFor="pais" className="text-[#F5F1E8]">
              País de Origem *
            </Label>
            <Input
              id="pais"
              value={formData.pais}
              onChange={(e) => setFormData({ ...formData, pais: e.target.value })}
              placeholder="Ex: Reino Unido"
              className="bg-[#2C3E50]/30 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
            />
          </div>

          {/* Foundation Year */}
          <div className="space-y-2">
            <Label htmlFor="anoFundacao" className="text-[#F5F1E8]">
              Ano de Fundação *
            </Label>
            <Input
              id="anoFundacao"
              type="number"
              value={formData.anoFundacao}
              onChange={(e) => setFormData({ ...formData, anoFundacao: Number.parseInt(e.target.value) })}
              placeholder="1913"
              className="bg-[#2C3E50]/30 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-[#2C3E50] text-[#F5F1E8]">
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={uploading || !formData.nome || !formData.pais}
            className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1A1A1A]"
          >
            {uploading ? "Salvando..." : brand ? "Salvar Alterações" : "Criar Marca"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
