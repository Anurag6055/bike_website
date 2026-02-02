import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Parse query parameters
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined
    const bikeType = searchParams.get('bikeType')
    const fuelType = searchParams.get('fuelType')
    const sortBy = searchParams.get('sortBy') || 'priceExShowroom'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 12

    // Build where clause
    const where: any = {
      isActive: true,
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.priceExShowroom = {}
      if (minPrice !== undefined) where.priceExShowroom.gte = minPrice
      if (maxPrice !== undefined) where.priceExShowroom.lte = maxPrice
    }

    if (bikeType) {
      where.bikeType = bikeType
    }

    if (fuelType) {
      where.fuelType = fuelType
    }

    // Get total count
    const total = await prisma.bike.count({ where })

    // Get bikes with pagination
    const bikes = await prisma.bike.findMany({
      where,
      include: {
        brand: {
          select: {
            id: true,
            name: true,
            logoUrl: true,
          },
        },
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
      skip: (page - 1) * limit,
      take: limit,
    })

    return NextResponse.json({
      bikes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching bikes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bikes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const bike = await prisma.bike.create({
      data: {
        ...body,
        priceExShowroom: Number(body.priceExShowroom),
        priceOnRoad: body.priceOnRoad ? Number(body.priceOnRoad) : undefined,
        engineCc: Number(body.engineCc),
        brandId: Number(body.brandId),
      },
      include: {
        brand: true,
      },
    })

    return NextResponse.json(bike, { status: 201 })
  } catch (error) {
    console.error('Error creating bike:', error)
    return NextResponse.json(
      { error: 'Failed to create bike' },
      { status: 500 }
    )
  }
}
