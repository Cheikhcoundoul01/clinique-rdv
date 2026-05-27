import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function GET() {
  const session = await getServerSession(authOptions)
  const rdvs = await prisma.rDV.findMany({
    where: { patientId: Number(session.user.id) },
    include: { medecin: { select: { nom: true } } },
    orderBy: { date: 'asc' }
  })
  return NextResponse.json(rdvs)
}