import type React from "react"
import { AdminTopBar } from "@/components/admin/admin-topbar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <AdminTopBar />
      <main className="container mx-auto p-6">{children}</main>
    </div>
  )
}
