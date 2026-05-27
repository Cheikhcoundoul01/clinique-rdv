import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { NextResponse } from 'next/server'

// 1. RÉCUPÉRER LES DISPOS
export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json([], { status: 401 })

    const dispos = await prisma.disponibilite.findMany({
      where: { medecinId: Number(session.user.id) },
      orderBy: { date: 'asc' }
    })
    return NextResponse.json(dispos || [])
  } catch (error) {
    console.error("Erreur GET:", error)
    return NextResponse.json([], { status: 500 })
  }
}

// 2. CRÉER UNE DISPO (Le code qui doit marcher !)
export async function POST(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { date, heure } = await req.json()

    // Vérification de sécurité
    if (!date || !heure) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 })
    }

    const dispo = await prisma.disponibilite.create({
      data: {
        medecinId: Number(session.user.id),
        date: new Date(date), // Prisma gère le format Date nativement
        heure: heure,
        dispo: true
      }
    })
    return NextResponse.json(dispo)
  } catch (error) {
    console.error("Erreur POST:", error)
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 500 })
  }
}

// 3. MODIFIER UNE DISPO
export async function PUT(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { id, date, heure } = await req.json()

    const updated = await prisma.disponibilite.update({
      where: { 
        id: Number(id), 
        medecinId: Number(session.user.id) 
      },
      data: { 
        date: new Date(date), 
        heure: heure 
      }
    })
    return NextResponse.json(updated)
  } catch (error) {
    console.error("Erreur PUT:", error)
    return NextResponse.json({ error: "Erreur modification" }, { status: 500 })
  }
}

// 4. SUPPRIMER UNE DISPO
export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: "ID manquant" }, { status: 400 })

    await prisma.disponibilite.delete({
      where: { 
        id: Number(id), 
        medecinId: Number(session.user.id) 
      }
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Erreur DELETE:", error)
    return NextResponse.json({ error: "Erreur suppression" }, { status: 500 })
  }
}