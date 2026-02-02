"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Bike, Search, TrendingUp, BookOpen } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [budgetRange, setBudgetRange] = useState([50000, 200000])
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const bikeTypes = [
    { id: 'Commuter', label: 'Commuter', icon: '🏍️' },
    { id: 'Sports', label: 'Sports', icon: '🏁' },
    { id: 'Cruiser', label: 'Cruiser', icon: '🛣️' },
    { id: 'Adventure', label: 'Adventure', icon: '🏔️' },
    { id: 'Electric', label: 'Electric', icon: '⚡' },
  ]

  const handleSearch = () => {
    const params = new URLSearchParams({
      minPrice: budgetRange[0].toString(),
      maxPrice: budgetRange[1].toString(),
    })
    
    if (selectedType) {
      params.append('bikeType', selectedType)
    }
    
    router.push(`/bikes?${params.toString()}`)
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bike className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">BikeFinder</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="/bikes" className="text-gray-600 hover:text-blue-600 transition-colors">Browse Bikes</a>
            <a href="/compare" className="text-gray-600 hover:text-blue-600 transition-colors">Compare</a>
            <a href="/docs" className="text-gray-600 hover:text-blue-600 transition-colors">Learn</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Find Your Perfect Bike
            <br />
            <span className="text-blue-600">by Budget, Not Brand</span>
          </h1>
          <p className="text-xl text-gray-600">
            Discover bikes across all brands within your budget. No more brand-first browsing.
          </p>
        </div>

        {/* Budget Search Card */}
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardContent className="p-8">
            <div className="space-y-6">
              {/* Budget Range Slider */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Your Budget Range
                </label>
                <Slider
                  value={budgetRange}
                  onValueChange={setBudgetRange}
                  min={40000}
                  max={500000}
                  step={10000}
                  className="mb-4"
                />
                <div className="flex justify-between text-lg font-semibold text-gray-900">
                  <span>{formatCurrency(budgetRange[0])}</span>
                  <span>{formatCurrency(budgetRange[1])}</span>
                </div>
              </div>

              {/* Bike Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Bike Type (Optional)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {bikeTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(selectedType === type.id ? null : type.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedType === type.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{type.icon}</div>
                      <div className="text-sm font-medium">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Button */}
              <Button
                onClick={handleSearch}
                className="w-full h-14 text-lg"
                size="lg"
              >
                <Search className="mr-2 h-5 w-5" />
                Find Bikes in My Budget
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-sm text-gray-600">Bikes Listed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">45+</div>
            <div className="text-sm text-gray-600">Brands</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">100%</div>
            <div className="text-sm text-gray-600">Free</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why BikeFinder?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Budget-First Search</h3>
                <p className="text-gray-600">
                  Enter your budget and instantly see all bikes across all brands. No more brand gatekeeping.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Smart Comparison</h3>
                <p className="text-gray-600">
                  Compare up to 4 bikes side-by-side with intelligent highlighting of key differences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Learn & Decide</h3>
                <p className="text-gray-600">
                  Understand bike terminology and concepts. Make informed decisions, not confused ones.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2026 BikeFinder. Budget-First Bike Discovery Platform.</p>
        </div>
      </footer>
    </div>
  )
}
