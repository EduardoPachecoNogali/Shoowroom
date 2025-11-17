import { NextResponse } from "next/server"

export async function POST() {
  const response = NextResponse.json({ success: true })
  response.cookies.set({ name: "admin-auth", value: "", maxAge: 0, path: "/", sameSite: "lax" })
  return response
}
