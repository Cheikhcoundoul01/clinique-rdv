import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const { nom, email, password, role } = await req.json()

    const existe = await prisma.user.findUnique({ where: { email } })
    if (existe) return NextResponse.json({ error: 'Email déjà utilisé' }, { status: 400 })

    const hash = await bcrypt.hash(password, 10)
    await prisma.user.create({ data: { nom, email, password: hash, role } })

    return NextResponse.json({ success: true })
  } catch (err) {
    // ✅ Affiche l'erreur réelle dans le terminal Next.js
    console.error('Erreur register:', err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}