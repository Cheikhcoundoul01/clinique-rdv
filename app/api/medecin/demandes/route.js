import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json([], { status: 401 })
    const demandes = await prisma.rDV.findMany({
      where: { medecinId: Number(session.user.id) },
      include: { patient: { select: { nom: true } } },
      orderBy: { date: 'asc' }
    })
    return NextResponse.json(demandes)
  } catch (error) { return NextResponse.json([], { status: 500 }) }
}

export async function PUT(req) {
  try {
    const { id, statut } = await req.json()

    // 1. Mise à jour du RDV
    const rdv = await prisma.rDV.update({
      where: { id: Number(id) },
      data: { statut }
    })

    // 2. Mise à jour de la disponibilité liée
    if (rdv.dispoId) {
      await prisma.disponibilite.update({
        where: { id: Number(rdv.dispoId) },
        data: { 
          // Si refusé, le créneau redevient libre (true)
          dispo: statut === 'refusé' 
        }
      })
    }

    return NextResponse.json(rdv)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Échec de la mise à jour" }, { status: 500 })
  }
}