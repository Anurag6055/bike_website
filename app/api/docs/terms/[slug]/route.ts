import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    const term = await prisma.docsTerm.findUnique({
      where: { slug },
    })

    if (!term) {
      return NextResponse.json(
        { error: 'Term not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(term)
  } catch (error) {
    console.error('Error fetching term:', error)
    return NextResponse.json(
      { error: 'Failed to fetch term' },
      { status: 500 }
    )
  }
}
