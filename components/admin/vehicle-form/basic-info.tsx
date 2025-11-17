"use client"

import { useContext } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { VehicleFormContext } from "../vehicle-form-drawer"

const YEARS = Array.from({ length: 101 }, (_, i) => 2050 - i)

export function VehicleBasicInfo() {
  const { formData, updateFormData: setFormData } = useContext(VehicleFormContext)

  return (
    <Card className="bg-[#2C3E50]/30 border-[#3E5266] p-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="marca" className="text-[#F5F1E8]">
            Marca
          </Label>
          <Select value={formData.brand || ""} onValueChange={(value) => setFormData({ ...formData, brand: value })}>
            <SelectTrigger id="marca" className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
              <SelectValue placeholder="Selecione a marca" />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
              <SelectItem value="Aston Martin">Aston Martin</SelectItem>
              <SelectItem value="Ferrari">Ferrari</SelectItem>
              <SelectItem value="Lamborghini">Lamborghini</SelectItem>
              <SelectItem value="Porsche">Porsche</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="modelo" className="text-[#F5F1E8]">
            Nome do carro *
          </Label>
          <Input
            id="modelo"
            value={formData.model || ""}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            placeholder="Ex: DB12"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="versao" className="text-[#F5F1E8]">
            Versão
          </Label>
          <Input
            id="versao"
            value={formData.version || ""}
            onChange={(e) => setFormData({ ...formData, version: e.target.value })}
            placeholder="Ex: Volante"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ano" className="text-[#F5F1E8]">
            Ano
          </Label>
          <Select
            value={formData.year?.toString() || ""}
            onValueChange={(value) => setFormData({ ...formData, year: Number.parseInt(value) })}
          >
            <SelectTrigger id="ano" className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
              <SelectValue placeholder="Selecione o ano" />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1A1A] border-[#2C3E50] max-h-[200px]">
              {YEARS.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="quilometragem" className="text-[#F5F1E8]">
            Quilometragem (km)
          </Label>
          <Input
            id="quilometragem"
            type="number"
            value={formData.mileage || ""}
            onChange={(e) => setFormData({ ...formData, mileage: Number.parseInt(e.target.value) || 0 })}
            placeholder="5000"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cor" className="text-[#F5F1E8]">
            Cor
          </Label>
          <Input
            id="cor"
            value={formData.color || ""}
            onChange={(e) => setFormData({ ...formData, color: e.target.value })}
            placeholder="Ex: Preto Metálico"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="combustivel" className="text-[#F5F1E8]">
            Combustível
          </Label>
          <Select value={formData.fuel || ""} onValueChange={(value) => setFormData({ ...formData, fuel: value })}>
            <SelectTrigger id="combustivel" className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
              <SelectValue placeholder="Selecione o combustível" />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
              <SelectItem value="Gasolina">Gasolina</SelectItem>
              <SelectItem value="Etanol">Etanol</SelectItem>
              <SelectItem value="Flex">Flex</SelectItem>
              <SelectItem value="Diesel">Diesel</SelectItem>
              <SelectItem value="Elétrico">Elétrico</SelectItem>
              <SelectItem value="Híbrido">Híbrido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="transmissao" className="text-[#F5F1E8]">
            Transmissão
          </Label>
          <Select
            value={formData.transmission || ""}
            onValueChange={(value) => setFormData({ ...formData, transmission: value })}
          >
            <SelectTrigger id="transmissao" className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
              <SelectItem value="Manual">Manual</SelectItem>
              <SelectItem value="Automático">Automático</SelectItem>
              <SelectItem value="Automatizado">Automatizado</SelectItem>
              <SelectItem value="CVT">CVT</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status" className="text-[#F5F1E8]">
            Status
          </Label>
          <Select
            value={formData.status || "disponivel"}
            onValueChange={(value) =>
              setFormData({ ...formData, status: value as "disponivel" | "reservado" | "vendido" })
            }
          >
            <SelectTrigger id="status" className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
              <SelectItem value="disponivel">Disponível</SelectItem>
              <SelectItem value="reservado">Reservado</SelectItem>
              <SelectItem value="vendido">Vendido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="localizacao" className="text-[#F5F1E8]">
            Localização
          </Label>
          <Input
            id="localizacao"
            value={formData.location || ""}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="Ex: São Paulo - SP"
            className="bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#6B7280]"
          />
        </div>
      </div>
    </Card>
  )
}
