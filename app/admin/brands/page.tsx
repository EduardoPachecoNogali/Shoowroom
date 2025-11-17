"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Edit, Trash2 } from "lucide-react"
import { BrandDialog } from "@/components/admin/brand-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"

interface Brand {
  id: string
  nome: string
  logo: string
  pais: string
  anoFundacao: number
  veiculosAtivos: number
}

const mockBrands: Brand[] = [
  {
    id: "1",
    nome: "Aston Martin",
    logo: "/aston-martin-logo.jpg",
    pais: "Reino Unido",
    anoFundacao: 1913,
    veiculosAtivos: 3,
  },
  {
    id: "2",
    nome: "Ferrari",
    logo: "/prancing-horse-logo.png",
    pais: "Itália",
    anoFundacao: 1947,
    veiculosAtivos: 0,
  },
  {
    id: "3",
    nome: "Lamborghini",
    logo: "/lamborghini-logo.png",
    pais: "Itália",
    anoFundacao: 1963,
    veiculosAtivos: 0,
  },
  {
    id: "4",
    nome: "Porsche",
    logo: "/porsche-logo.png",
    pais: "Alemanha",
    anoFundacao: 1931,
    veiculosAtivos: 0,
  },
]

export default function BrandsPage() {
  const { toast } = useToast()
  const [brands, setBrands] = useState<Brand[]>(mockBrands)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [brandToDelete, setBrandToDelete] = useState<Brand | null>(null)

  const handleCreate = () => {
    setSelectedBrand(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (brand: Brand) => {
    setSelectedBrand(brand)
    setIsDialogOpen(true)
  }

  const handleDelete = (brand: Brand) => {
    setBrandToDelete(brand)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (brandToDelete) {
      setBrands(brands.filter((b) => b.id !== brandToDelete.id))
      toast({
        title: "Marca excluída",
        description: `${brandToDelete.nome} foi removida com sucesso.`,
      })
    }
    setDeleteDialogOpen(false)
    setBrandToDelete(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Gerenciar Marcas</h1>
          <p className="text-slate-400 mt-1">Adicione e gerencie as marcas de veículos disponíveis</p>
        </div>
        <Button onClick={handleCreate} className="bg-emerald-500 hover:bg-emerald-600 text-white">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Marca
        </Button>
      </div>

      {/* Brands Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {brands.map((brand) => (
          <Card key={brand.id} className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Logo */}
              <div className="h-20 w-20 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                <img src={brand.logo || "/placeholder.svg"} alt={brand.nome} className="h-16 w-16 object-contain" />
              </div>

              {/* Info */}
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-semibold text-white">{brand.nome}</h3>
                <div className="space-y-1 text-sm text-slate-400">
                  <p>{brand.pais}</p>
                  <p>Fundada em {brand.anoFundacao}</p>
                  <p className="text-emerald-500 font-medium">{brand.veiculosAtivos} veículos ativos</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 w-full">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(brand)}
                  className="flex-1 border-slate-700 text-slate-300 hover:text-white"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(brand)}
                  className="border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Brand Dialog */}
      <BrandDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} brand={selectedBrand} />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-slate-900 border-slate-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              Tem certeza que deseja excluir a marca <span className="font-semibold">{brandToDelete?.nome}</span>? Esta
              ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800 text-white border-slate-700 hover:bg-slate-700">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-500 text-white hover:bg-red-600">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
