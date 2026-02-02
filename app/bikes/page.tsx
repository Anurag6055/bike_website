"use client"

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bike, ArrowLeft } from 'lucide-react'

interface BikeData {
  id: number
  model: string
  variant: string | null
  priceExShowroom: number
  engineCc: number
  mileageClaimed: number | null
  gears: number | null
  features: string[] | null
  bikeType: string
  brand: {
    id: number
    name: string
    logoUrl: string | null
  }
}

export default function BikesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [bikes, setBikes] = useState<BikeData[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchBikes()
  }, [searchParams])

  const fetchBikes = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams(searchParams.toString())
      const response = await fetch(`/api/bikes?${params.toString()}`)
      const data = await response.json()
      setBikes(data.bikes)
      setTotal(data.pagination.total)
    } catch (error) {
      console.error('Error fetching bikes:', error)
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading bikes...</p>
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
            <a href="/compare" className="text-gray-600 hover:text-blue-600 transition-colors">Compare</a>
            <a href="/docs" className="text-gray-600 hover:text-blue-600 transition-colors">Learn</a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button and Results Count */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={() => router.push('/')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Search
          </Button>
          <p className="text-gray-600">
            <span className="font-bold text-blue-600">{total}</span> bikes found
          </p>
        </div>

        {/* Bikes Grid */}
        {bikes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <Card key={bike.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push(`/bikes/${bike.id}`)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600">{bike.brand.name}</p>
                      <h3 className="text-xl font-bold text-gray-900">{bike.model}</h3>
                      {bike.variant && (
                        <p className="text-sm text-gray-500">{bike.variant}</p>
                      )}
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-600 rounded">
                      {bike.bikeType}
                    </span>
                  </div>

                  <div className="mb-4">
                    <p className="text-2xl font-bold text-blue-600">
                      {formatCurrency(Number(bike.priceExShowroom))}
                    </p>
                    <p className="text-xs text-gray-500">Ex-showroom</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                    <div>
                      <p className="text-gray-500">Engine</p>
                      <p className="font-medium">{bike.engineCc}cc</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Mileage</p>
                      <p className="font-medium">{bike.mileageClaimed || 'N/A'} kmpl</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Gears</p>
                      <p className="font-medium">{bike.gears || 'N/A'}-speed</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Type</p>
                      <p className="font-medium">{bike.bikeType}</p>
                    </div>
                  </div>

                  {bike.features && bike.features.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {bike.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                          {feature}
                        </span>
                      ))}
                      {bike.features.length > 3 && (
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                          +{bike.features.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button 
                      variant="default" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation()
                        router.push(`/bikes/${bike.id}`)
                      }}
                    >
                      View Details
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        // Add to comparison logic here
                      }}
                    >
                      Compare
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-4">No bikes found matching your criteria</p>
            <Button onClick={() => router.push('/')}>
              Adjust Your Search
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
