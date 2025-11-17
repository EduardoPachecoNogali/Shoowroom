"use client"

import { AlertCircle, Database } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export function SupabaseStatusBanner() {
  const isConfigured = !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

  if (isConfigured) {
    return null
  }

  return (
    <Alert className="bg-amber-500/10 border-amber-500/20 mb-6">
      <AlertCircle className="h-4 w-4 text-amber-500" />
      <AlertTitle className="text-amber-500">Supabase não configurado</AlertTitle>
      <AlertDescription className="text-[#F5F1E8] mt-2">
        <p className="mb-3">
          O sistema está usando dados de demonstração. Para salvar dados reais, configure o Supabase:
        </p>
        <ol className="list-decimal list-inside space-y-1 text-sm mb-3">
          <li>
            Abra a seção <strong>Connect</strong> na barra lateral
          </li>
          <li>
            Adicione a integração <strong>Supabase</strong>
          </li>
          <li>
            Execute os scripts SQL na pasta <code className="bg-[#1A1A1A] px-1 py-0.5 rounded">scripts/</code>
          </li>
        </ol>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="bg-[#D4AF37] hover:bg-[#C9A961] text-[#1A1A1A]"
            onClick={() => {
              // User will need to manually open the sidebar
              alert('Abra a seção "Connect" na barra lateral à esquerda para adicionar o Supabase')
            }}
          >
            <Database className="h-3 w-3 mr-1" />
            Configurar Supabase
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  )
}
