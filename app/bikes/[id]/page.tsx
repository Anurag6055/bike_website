"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bike, ArrowLeft, ExternalLink } from 'lucide-react'

interface BikeDetail {
  id: number
  model: string
  variant: string | null
  priceExShowroom: number
  priceOnRoad: number | null
  engineCc: number
  engineType: string | null
  fuelType: string
  maxPower: string | null
  maxTorque: string | null
  coolingType: string | null
  fuelSystem: string | null
  mileageClaimed: number | null
  topSpeed: number | null
  acceleration0To60: number | null
  transmissionType: string | null
  gears: number | null
  weightKg: number | null
  seatHeightMm: number | null
  groundClearanceMm: number | null
  wheelbaseMm: number | null
  fuelCapacityLiters: number | null
  bikeType: string
  features: string[] | null
  officialUrl: string | null
  launchYear: number | null
  brand: {
    id: number
    name: string
    websiteUrl: string | null
  }
  similarBikes: Array<{
    id: number
    model: string
    priceExShowroom: number
    engineCc: number
    brand: {
      name: string
    }
  }>
}

export default function BikeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [bike, setBike] = useState<BikeDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [bikeId, setBikeId] = useState<string | null>(null)

  useEffect(() => {
    params.then((resolvedParams) => {
      setBikeId(resolvedParams.id)
    })
  }, [params])

  useEffect(() => {
    if (bikeId) {
      fetchBike()
    }
  }, [bikeId])

  const fetchBike = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/bikes/${bikeId}`)
      const data = await response.json()
      setBike(data)
    } catch (error) {
      console.error('Error fetching bike:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value)
  }

  if (loading || !bike) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading bike details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bike className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">BikeFinder</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</a>
            <a href="/bikes" className="text-gray-600 hover:text-blue-600 transition-colors">Browse</a>
            <a href="/compare" className="text-gray-600 hover:text-blue-600 transition-colors">Compare</a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="gap-2 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-600 mb-1">{bike.brand.name}</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{bike.model}</h1>
              {bike.variant && (
                <p className="text-xl text-gray-600 mb-4">{bike.variant}</p>
              )}
              
              <div className="flex items-baseline gap-4 mb-6">
                <div>
                  <p className="text-3xl font-bold text-blue-600">
                    {formatCurrency(Number(bike.priceExShowroom))}
                  </p>
                  <p className="text-sm text-gray-500">Ex-showroom</p>
                </div>
                {bike.priceOnRoad && (
                  <div>
                    <p className="text-xl font-semibold text-gray-700">
                      {formatCurrency(Number(bike.priceOnRoad))}
                    </p>
                    <p className="text-xs text-gray-500">On-road (est.)</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                {bike.officialUrl && (
                  <Button
                    onClick={() => window.open(bike.officialUrl!, '_blank')}
                    className="gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Official Website
                  </Button>
                )}
                <Button variant="outline">
                  Add to Compare
                </Button>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg flex items-center justify-center h-64 md:h-auto">
              <p className="text-gray-400 text-center">
                <Bike className="h-24 w-24 mx-auto mb-2 opacity-30" />
                Bike Image Placeholder
              </p>
            </div>
          </div>
        </div>

        {/* Quick Specs */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">{bike.engineCc}</p>
              <p className="text-sm text-gray-600">CC</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">{bike.mileageClaimed || 'N/A'}</p>
              <p className="text-sm text-gray-600">kmpl (claimed)</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">{bike.gears || 'N/A'}</p>
              <p className="text-sm text-gray-600">Gears</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">{bike.weightKg || 'N/A'}</p>
              <p className="text-sm text-gray-600">kg Weight</p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Specs */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Engine */}
              <div>
                <h3 className="font-semibold text-lg mb-3 text-gray-900">Engine & Performance</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Displacement</span>
                    <span className="font-medium">{bike.engineCc} cc</span>
                  </div>
                  {bike.engineType && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Engine Type</span>
                      <span className="font-medium">{bike.engineType}</span>
                    </div>
                  )}
                  {bike.maxPower && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Max Power</span>
                      <span className="font-medium">{bike.maxPower}</span>
                    </div>
                  )}
                  {bike.maxTorque && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Max Torque</span>
                      <span className="font-medium">{bike.maxTorque}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Fuel Type</span>
                    <span className="font-medium">{bike.fuelType}</span>
                  </div>
                  {bike.coolingType && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Cooling</span>
                      <span className="font-medium">{bike.coolingType}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Dimensions */}
              <div>
                <h3 className="font-semibold text-lg mb-3 text-gray-900">Dimensions & Weight</h3>
                <div className="space-y-2">
                  {bike.weightKg && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Weight</span>
                      <span className="font-medium">{bike.weightKg} kg</span>
                    </div>
                  )}
                  {bike.seatHeightMm && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Seat Height</span>
                      <span className="font-medium">{bike.seatHeightMm} mm</span>
                    </div>
                  )}
                  {bike.groundClearanceMm && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Ground Clearance</span>
                      <span className="font-medium">{bike.groundClearanceMm} mm</span>
                    </div>
                  )}
                  {bike.wheelbaseMm && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Wheelbase</span>
                      <span className="font-medium">{bike.wheelbaseMm} mm</span>
                    </div>
                  )}
                  {bike.fuelCapacityLiters && (
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Fuel Capacity</span>
                      <span className="font-medium">{bike.fuelCapacityLiters} liters</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            {bike.features && bike.features.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-lg mb-3 text-gray-900">Key Features</h3>
                <div className="flex flex-wrap gap-2">
                  {bike.features.map((feature, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Similar Bikes */}
        {bike.similarBikes && bike.similarBikes.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Similar Bikes in Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                {bike.similarBikes.map((similarBike) => (
                  <div
                    key={similarBike.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => router.push(`/bikes/${similarBike.id}`)}
                  >
                    <p className="text-xs text-gray-600">{similarBike.brand.name}</p>
                    <h4 className="font-semibold text-gray-900 mb-2">{similarBike.model}</h4>
                    <p className="text-lg font-bold text-blue-600 mb-1">
                      {formatCurrency(Number(similarBike.priceExShowroom))}
                    </p>
                    <p className="text-sm text-gray-600">{similarBike.engineCc}cc</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
