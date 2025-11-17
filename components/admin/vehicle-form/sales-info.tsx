"use client"

import { useVehicleForm } from "@/hooks/useVehicleForm"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

export function VehicleSalesInfo() {
  const { formData, updateFormData } = useVehicleForm()
  const showPromotionalPrice = formData.showPromotionalPrice ?? true

  return (
    <Card className="bg-[#2C3E50]/30 border-[#3E5266] p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <Label className="text-[#F5F1E8]">Mostrar preço promocional</Label>
          <p className="text-xs text-[#9CA3AF]">Ative para exibir o valor promocional no showroom.</p>
        </div>
        <Switch
          checked={showPromotionalPrice}
          onCheckedChange={(checked) => updateFormData({ showPromotionalPrice: checked })}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="costPrice" className="text-[#F5F1E8]">
            Preço de Custo (R$)
          </Label>
          <Input
            id="costPrice"
            type="number"
            value={formData.costPrice || ""}
            onChange={(e) => updateFormData({ costPrice: Number.parseFloat(e.target.value) || 0 })}
            placeholder="1000000"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
          <p className="text-xs text-[#9CA3AF]">Valor pago pelo veículo (apenas admin)</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="preco" className="text-[#F5F1E8]">
            Preço de Venda (R$)
          </Label>
          <Input
            id="preco"
            type="number"
            value={formData.price || ""}
            onChange={(e) => updateFormData({ price: Number.parseFloat(e.target.value) || 0 })}
            placeholder="1200000"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="precoPromocional" className="text-[#F5F1E8]">
            Preço Promocional (R$)
          </Label>
          <Input
            id="precoPromocional"
            type="number"
            value={formData.promotionalPrice || ""}
            onChange={(e) => updateFormData({ promotionalPrice: Number.parseFloat(e.target.value) || undefined })}
            placeholder="1150000"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
          <p className="text-xs text-[#9CA3AF]">
            {showPromotionalPrice
              ? "Será exibido no showroom enquanto houver valor preenchido."
              : "Desative o switch acima para ocultar esse preço do carro."}
          </p>
        </div>
      </div>

      {formData.costPrice && formData.price && (
        <div className="p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg">
          <p className="text-[#F5F1E8] text-sm font-medium">
            Lucro Estimado:{" "}
            <span className="text-[#D4AF37] text-lg font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
                minimumFractionDigits: 0,
              }).format(formData.price - formData.costPrice)}
            </span>
          </p>
        </div>
      )}

      {formData.status === "vendido" && (
        <div className="grid gap-4 md:grid-cols-2 p-4 bg-[#10b981]/10 border border-[#10b981]/30 rounded-lg">
          <div className="space-y-2">
            <Label htmlFor="soldPrice" className="text-[#F5F1E8]">
              Valor Final de Venda (R$) *
            </Label>
            <Input
              id="soldPrice"
              type="number"
              value={formData.soldPrice || ""}
              onChange={(e) => updateFormData({ soldPrice: Number.parseFloat(e.target.value) || 0 })}
              placeholder="1180000"
              className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="soldDate" className="text-[#F5F1E8]">
              Data da Venda *
            </Label>
            <Input
              id="soldDate"
              type="date"
              value={formData.soldDate ? formData.soldDate.split("T")[0] : ""}
              onChange={(e) =>
                updateFormData({
                  soldDate: e.target.value ? new Date(e.target.value).toISOString() : undefined,
                })
              }
              className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]"
            />
          </div>

          {formData.costPrice && formData.soldPrice && (
            <div className="col-span-2 p-3 bg-[#10b981]/20 border border-[#10b981]/40 rounded-lg">
              <p className="text-[#F5F1E8] text-sm font-medium">
                Lucro Real:{" "}
                <span className="text-[#10b981] text-xl font-bold">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                    minimumFractionDigits: 0,
                  }).format(formData.soldPrice - formData.costPrice)}
                </span>
              </p>
            </div>
          )}
        </div>
      )}

      {/* ... existing description and features fields ... */}
      <div className="space-y-2">
        <Label htmlFor="descricao" className="text-[#F5F1E8]">
          Descrição
        </Label>
        <Textarea
          id="descricao"
          value={formData.description || ""}
          onChange={(e) => updateFormData({ description: e.target.value })}
          placeholder="Descreva os principais destaques e características do veículo..."
          rows={6}
          className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280] resize-none"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="features" className="text-[#F5F1E8]">
          Características (uma por linha)
        </Label>
        <Textarea
          id="features"
          value={formData.features?.join("\n") || ""}
          onChange={(e) => updateFormData({ features: e.target.value.split("\n").filter((f) => f.trim()) })}
          placeholder="Motor V12 Twin-Turbo&#10;Interior em couro premium&#10;Sistema de som Bang & Olufsen"
          rows={6}
          className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280] resize-none"
        />
        <p className="text-xs text-[#9CA3AF]">Digite uma característica por linha</p>
      </div>
    </Card>
  )
}
