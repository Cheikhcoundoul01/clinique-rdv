 import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  const dispos = await prisma.disponibilite.findMany({
    where: { dispo: true },
    include: { medecin: { select: { nom: true, id: true } } },
    orderBy: { date: 'asc' }
  })
  return NextResponse.json(dispos)
}
