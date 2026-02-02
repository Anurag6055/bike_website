import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const bikeId = Number(id)

    const bike = await prisma.bike.findUnique({
      where: { id: bikeId },
      include: {
        brand: true,
        bikeFeatures: {
          include: {
            feature: true,
          },
        },
      },
    })

    if (!bike) {
      return NextResponse.json(
        { error: 'Bike not found' },
        { status: 404 }
      )
    }

    // Get similar bikes (same type, similar price range)
    const similarBikes = await prisma.bike.findMany({
      where: {
        id: { not: bikeId },
        bikeType: bike.bikeType,
        priceExShowroom: {
          gte: Number(bike.priceExShowroom) * 0.7,
          lte: Number(bike.priceExShowroom) * 1.3,
        },
        isActive: true,
      },
      include: {
        brand: {
          select: {
            id: true,
            name: true,
            logoUrl: true,
          },
        },
      },
      take: 4,
    })

    return NextResponse.json({
      ...bike,
      similarBikes,
    })
  } catch (error) {
    console.error('Error fetching bike:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bike' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const bike = await prisma.bike.update({
      where: { id: Number(id) },
      data: body,
      include: {
        brand: true,
      },
    })

    return NextResponse.json(bike)
  } catch (error) {
    console.error('Error updating bike:', error)
    return NextResponse.json(
      { error: 'Failed to update bike' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.bike.delete({
      where: { id: Number(id) },
    })

    return NextResponse.json({ message: 'Bike deleted successfully' })
  } catch (error) {
    console.error('Error deleting bike:', error)
    return NextResponse.json(
      { error: 'Failed to delete bike' },
      { status: 500 }
    )
  }
}
