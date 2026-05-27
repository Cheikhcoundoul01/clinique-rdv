import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function POST(req) {
  const session = await getServerSession(authOptions)
  const { disponibiliteId, medecinId, date, heure } = await req.json()

  const rdv = await prisma.rDV.create({
    data: {
      patientId: Number(session.user.id),
      medecinId: Number(medecinId),
      date: new Date(date),
      heure,
      statut: 'en attente'
    }
  })

  await prisma.disponibilite.update({
    where: { id: Number(disponibiliteId) },
    data: { dispo: false }
  })

  return NextResponse.json({ success: true })
}