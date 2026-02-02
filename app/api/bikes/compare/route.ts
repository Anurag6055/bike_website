import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { bikeIds } = body

    if (!bikeIds || !Array.isArray(bikeIds) || bikeIds.length < 2 || bikeIds.length > 4) {
      return NextResponse.json(
        { error: 'Please provide 2-4 bike IDs to compare' },
        { status: 400 }
      )
    }

    const bikes = await prisma.bike.findMany({
      where: {
        id: {
          in: bikeIds.map((id: string | number) => Number(id)),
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
    })

    if (bikes.length !== bikeIds.length) {
      return NextResponse.json(
        { error: 'Some bikes not found' },
        { status: 404 }
      )
    }

    // Structure the comparison data
    const comparison = {
      bikes,
      comparison: {
        pricing: bikes.map(bike => ({
          bikeId: bike.id,
          exShowroom: bike.priceExShowroom,
          onRoad: bike.priceOnRoad,
        })),
        engine: bikes.map(bike => ({
          bikeId: bike.id,
          cc: bike.engineCc,
          power: bike.maxPower,
          torque: bike.maxTorque,
          type: bike.engineType,
          cooling: bike.coolingType,
        })),
        performance: bikes.map(bike => ({
          bikeId: bike.id,
          mileage: bike.mileageClaimed,
          topSpeed: bike.topSpeed,
          acceleration: bike.acceleration0To60,
        })),
        physical: bikes.map(bike => ({
          bikeId: bike.id,
          weight: bike.weightKg,
          seatHeight: bike.seatHeightMm,
          groundClearance: bike.groundClearanceMm,
          fuelCapacity: bike.fuelCapacityLiters,
        })),
        features: bikes.map(bike => ({
          bikeId: bike.id,
          features: bike.features,
        })),
      },
    }

    return NextResponse.json(comparison)
  } catch (error) {
    console.error('Error comparing bikes:', error)
    return NextResponse.json(
      { error: 'Failed to compare bikes' },
      { status: 500 }
    )
  }
}
