import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const ADMIN_USERNAME = process.env.ADMIN_USERNAME
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD
const ADMIN_AUTH_TOKEN = process.env.ADMIN_AUTH_TOKEN

export async function POST(request: NextRequest) {
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !ADMIN_AUTH_TOKEN) {
    return NextResponse.json(
      { error: "Configuração de admin inválida" },
      { status: 500 },
    )
  }

  let payload: { username?: string; password?: string }
  try {
    payload = (await request.json()) ?? {}
  } catch (error) {
    return NextResponse.json({ error: "Requisição inválida" }, { status: 400 })
  }

  if (
    payload.username !== ADMIN_USERNAME ||
    payload.password !== ADMIN_PASSWORD
  ) {
    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 })
  }

  const response = NextResponse.json({ success: true })
  response.cookies.set({
    name: "admin-auth",
    value: ADMIN_AUTH_TOKEN,
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
  })
  return response
}
