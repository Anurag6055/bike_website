import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create Brands
  const brands = await Promise.all([
    prisma.brand.upsert({
      where: { name: 'Yamaha' },
      update: {},
      create: {
        name: 'Yamaha',
        logoUrl: '/brands/yamaha.png',
        description: 'Japanese motorcycle manufacturer known for performance bikes',
        websiteUrl: 'https://www.yamaha-motor-india.com',
      },
    }),
    prisma.brand.upsert({
      where: { name: 'Honda' },
      update: {},
      create: {
        name: 'Honda',
        logoUrl: '/brands/honda.png',
        description: 'World leader in two-wheeler manufacturing',
        websiteUrl: 'https://www.honda2wheelersindia.com',
      },
    }),
    prisma.brand.upsert({
      where: { name: 'Hero' },
      update: {},
      create: {
        name: 'Hero',
        logoUrl: '/brands/hero.png',
        description: 'India\'s largest two-wheeler manufacturer',
        websiteUrl: 'https://www.heromotocorp.com',
      },
    }),
    prisma.brand.upsert({
      where: { name: 'Royal Enfield' },
      update: {},
      create: {
        name: 'Royal Enfield',
        logoUrl: '/brands/royal-enfield.png',
        description: 'Heritage motorcycle brand famous for cruisers',
        websiteUrl: 'https://www.royalenfield.com',
      },
    }),
    prisma.brand.upsert({
      where: { name: 'KTM' },
      update: {},
      create: {
        name: 'KTM',
        logoUrl: '/brands/ktm.png',
        description: 'Austrian manufacturer of sports motorcycles',
        websiteUrl: 'https://www.ktm.com',
      },
    }),
    prisma.brand.upsert({
      where: { name: 'TVS' },
      update: {},
      create: {
        name: 'TVS',
        logoUrl: '/brands/tvs.png',
        description: 'Indian motorcycle manufacturer',
        websiteUrl: 'https://www.tvsmotor.com',
      },
    }),
  ])

  console.log(`✅ Created ${brands.length} brands`)

  // Create Features
  const features = await Promise.all([
    prisma.feature.upsert({
      where: { name: 'ABS' },
      update: {},
      create: {
        name: 'ABS',
        category: 'Safety',
        description: 'Anti-lock Braking System prevents wheel lockup during braking',
        docSlug: 'abs',
      },
    }),
    prisma.feature.upsert({
      where: { name: 'Slipper Clutch' },
      update: {},
      create: {
        name: 'Slipper Clutch',
        category: 'Performance',
        description: 'Prevents rear wheel hop during aggressive downshifts',
        docSlug: 'slipper-clutch',
      },
    }),
    prisma.feature.upsert({
      where: { name: 'LED Headlights' },
      update: {},
      create: {
        name: 'LED Headlights',
        category: 'Technology',
        description: 'Energy-efficient LED lighting',
        docSlug: 'led-lights',
      },
    }),
    prisma.feature.upsert({
      where: { name: 'Digital Console' },
      update: {},
      create: {
        name: 'Digital Console',
        category: 'Technology',
        description: 'Fully digital instrument cluster',
        docSlug: 'digital-console',
      },
    }),
  ])

  console.log(`✅ Created ${features.length} features`)

  // Create Bikes
  const yamahaMT15 = await prisma.bike.upsert({
    where: { id: 1 },
    update: {},
    create: {
      brandId: brands[0].id, // Yamaha
      model: 'MT-15',
      variant: 'Version 2.0',
      priceExShowroom: 163900,
      priceOnRoad: 185000,
      engineCc: 155,
      engineType: 'Single Cylinder, Liquid Cooled',
      fuelType: 'Petrol',
      maxPower: '18.1 PS @ 10,000 rpm',
      maxTorque: '14.1 Nm @ 7,500 rpm',
      coolingType: 'Liquid Cooled',
      fuelSystem: 'Fuel Injection',
      mileageClaimed: 45.5,
      topSpeed: 136,
      acceleration0To60: 4.8,
      transmissionType: 'Manual',
      gears: 6,
      weightKg: 141,
      seatHeightMm: 810,
      groundClearanceMm: 155,
      wheelbaseMm: 1335,
      fuelCapacityLiters: 10,
      bikeType: 'Sports',
      features: ['Slipper Clutch', 'LED Headlights', 'Digital Console', 'Single Channel ABS', 'VVA', 'USD Forks'],
      images: ['/bikes/mt15/front.jpg', '/bikes/mt15/side.jpg', '/bikes/mt15/rear.jpg'],
      officialUrl: 'https://www.yamaha-motor-india.com/mt15.html',
      launchYear: 2019,
      isActive: true,
    },
  })

  const hondaShine = await prisma.bike.upsert({
    where: { id: 2 },
    update: {},
    create: {
      brandId: brands[1].id, // Honda
      model: 'Shine',
      variant: 'Standard',
      priceExShowroom: 79900,
      priceOnRoad: 92000,
      engineCc: 125,
      engineType: 'Single Cylinder, Air Cooled',
      fuelType: 'Petrol',
      maxPower: '10.7 PS @ 7,500 rpm',
      maxTorque: '11 Nm @ 6,000 rpm',
      coolingType: 'Air Cooled',
      fuelSystem: 'Fuel Injection',
      mileageClaimed: 65,
      topSpeed: 100,
      transmissionType: 'Manual',
      gears: 5,
      weightKg: 123,
      seatHeightMm: 765,
      groundClearanceMm: 165,
      wheelbaseMm: 1313,
      fuelCapacityLiters: 10.5,
      bikeType: 'Commuter',
      features: ['LED Headlights', 'Digital-Analog Console', 'CBS'],
      images: ['/bikes/shine/front.jpg', '/bikes/shine/side.jpg'],
      officialUrl: 'https://www.honda2wheelersindia.com/shine',
      launchYear: 2006,
      isActive: true,
    },
  })

  const heroSplendor = await prisma.bike.upsert({
    where: { id: 3 },
    update: {},
    create: {
      brandId: brands[2].id, // Hero
      model: 'Splendor Plus',
      variant: 'Standard',
      priceExShowroom: 68990,
      priceOnRoad: 78500,
      engineCc: 97,
      engineType: 'Single Cylinder, Air Cooled',
      fuelType: 'Petrol',
      maxPower: '7.91 PS @ 8,000 rpm',
      maxTorque: '8.05 Nm @ 6,000 rpm',
      coolingType: 'Air Cooled',
      fuelSystem: 'Carburetor',
      mileageClaimed: 80,
      topSpeed: 85,
      transmissionType: 'Manual',
      gears: 4,
      weightKg: 112,
      seatHeightMm: 785,
      groundClearanceMm: 180,
      wheelbaseMm: 1265,
      fuelCapacityLiters: 9.8,
      bikeType: 'Commuter',
      features: ['Analog Console', 'Kick Start', 'i3S Technology'],
      images: ['/bikes/splendor/front.jpg', '/bikes/splendor/side.jpg'],
      officialUrl: 'https://www.heromotocorp.com/en-in/splendor-plus',
      launchYear: 1994,
      isActive: true,
    },
  })

  const reClassic350 = await prisma.bike.upsert({
    where: { id: 4 },
    update: {},
    create: {
      brandId: brands[3].id, // Royal Enfield
      model: 'Classic 350',
      variant: 'Single Channel',
      priceExShowroom: 195000,
      priceOnRoad: 225000,
      engineCc: 349,
      engineType: 'Single Cylinder, Air-Oil Cooled',
      fuelType: 'Petrol',
      maxPower: '20.2 PS @ 6,100 rpm',
      maxTorque: '27 Nm @ 4,000 rpm',
      coolingType: 'Air-Oil Cooled',
      fuelSystem: 'Fuel Injection',
      mileageClaimed: 37,
      topSpeed: 120,
      transmissionType: 'Manual',
      gears: 5,
      weightKg: 195,
      seatHeightMm: 805,
      groundClearanceMm: 170,
      wheelbaseMm: 1370,
      fuelCapacityLiters: 13,
      bikeType: 'Cruiser',
      features: ['Single Channel ABS', 'Analog Console', 'Dual Tone', 'Disc Brakes'],
      images: ['/bikes/classic350/front.jpg', '/bikes/classic350/side.jpg'],
      officialUrl: 'https://www.royalenfield.com/in/en/motorcycles/classic-350/',
      launchYear: 2021,
      isActive: true,
    },
  })

  const ktmDuke250 = await prisma.bike.upsert({
    where: { id: 5 },
    update: {},
    create: {
      brandId: brands[4].id, // KTM
      model: 'Duke 250',
      variant: 'Standard',
      priceExShowroom: 239000,
      priceOnRoad: 275000,
      engineCc: 248,
      engineType: 'Single Cylinder, Liquid Cooled',
      fuelType: 'Petrol',
      maxPower: '30 PS @ 9,000 rpm',
      maxTorque: '24 Nm @ 7,500 rpm',
      coolingType: 'Liquid Cooled',
      fuelSystem: 'Fuel Injection',
      mileageClaimed: 35,
      topSpeed: 135,
      acceleration0To60: 3.8,
      transmissionType: 'Manual',
      gears: 6,
      weightKg: 161,
      seatHeightMm: 830,
      groundClearanceMm: 185,
      wheelbaseMm: 1357,
      fuelCapacityLiters: 13.5,
      bikeType: 'Sports',
      features: ['Slipper Clutch', 'LED Headlights', 'TFT Display', 'Dual Channel ABS', 'USD Forks', 'Supermoto Mode'],
      images: ['/bikes/duke250/front.jpg', '/bikes/duke250/side.jpg'],
      officialUrl: 'https://www.ktm.com/en-in/models/naked-bike/ktm-250-duke.html',
      launchYear: 2017,
      isActive: true,
    },
  })

  const tvsApache = await prisma.bike.upsert({
    where: { id: 6 },
    update: {},
    create: {
      brandId: brands[5].id, // TVS
      model: 'Apache RTR 160 4V',
      variant: 'Standard',
      priceExShowroom: 129900,
      priceOnRoad: 148000,
      engineCc: 159,
      engineType: 'Single Cylinder, Oil Cooled',
      fuelType: 'Petrol',
      maxPower: '17.55 PS @ 9,250 rpm',
      maxTorque: '14.73 Nm @ 7,250 rpm',
      coolingType: 'Oil Cooled',
      fuelSystem: 'Fuel Injection',
      mileageClaimed: 45,
      topSpeed: 114,
      transmissionType: 'Manual',
      gears: 5,
      weightKg: 149,
      seatHeightMm: 800,
      groundClearanceMm: 180,
      wheelbaseMm: 1357,
      fuelCapacityLiters: 12,
      bikeType: 'Sports',
      features: ['Single Channel ABS', 'LED Headlights', 'Digital Console', 'SmartXonnect', 'Race Tuned Suspension'],
      images: ['/bikes/apache/front.jpg', '/bikes/apache/side.jpg'],
      officialUrl: 'https://www.tvsmotor.com/tvs-apache-rtr-160-4v',
      launchYear: 2018,
      isActive: true,
    },
  })

  console.log(`✅ Created 6 bikes`)

  // Create Documentation Terms
  const ccTerm = await prisma.docsTerm.upsert({
    where: { slug: 'what-is-cc' },
    update: {},
    create: {
      slug: 'what-is-cc',
      title: 'What is CC (Cubic Capacity)?',
      simpleDefinition: 'CC stands for Cubic Capacity - it\'s the size of your bike\'s engine. Bigger CC = more power.',
      technicalDefinition: 'Engine displacement in cubic centimeters (cc) represents the total volume of all cylinders in the engine. It\'s calculated using bore, stroke, and number of cylinders.',
      whyItMatters: 'Higher CC generally means more power and acceleration, but also higher fuel consumption and price. Lower CC bikes are more fuel-efficient and easier to handle.',
      examples: '100-125cc: Commuter bikes (Hero Splendor, Honda Shine)\n150-200cc: Performance commuters (TVS Apache, Yamaha FZ)\n300cc+: Performance bikes (KTM Duke, Royal Enfield)',
      content: '# Understanding Engine CC\n\nCubic Capacity (CC) is one of the most important specifications when choosing a bike...',
      relatedTerms: ['bore-stroke', 'displacement', 'power'],
    },
  })

  const absTerm = await prisma.docsTerm.upsert({
    where: { slug: 'what-is-abs' },
    update: {},
    create: {
      slug: 'what-is-abs',
      title: 'What is ABS (Anti-lock Braking System)?',
      simpleDefinition: 'ABS prevents your wheels from locking up during hard braking, keeping you in control.',
      technicalDefinition: 'An electronic system that modulates brake pressure to prevent wheel lockup, maintaining steering control during emergency braking situations.',
      whyItMatters: 'ABS significantly reduces stopping distance on wet or slippery roads and prevents skidding. It\'s a crucial safety feature, especially for new riders.',
      examples: 'Single Channel ABS: Works on front wheel only\nDual Channel ABS: Works on both wheels independently for maximum safety',
      content: '# ABS Technology Explained\n\nAnti-lock Braking System is now mandatory on bikes above 125cc in India...',
      relatedTerms: ['cbs', 'braking-system'],
    },
  })

  console.log(`✅ Created 2 documentation terms`)

  // Create Documentation Concepts
  const slipperClutchConcept = await prisma.docsConcept.upsert({
    where: { slug: 'slipper-clutch' },
    update: {},
    create: {
      slug: 'slipper-clutch',
      title: 'Slipper Clutch',
      summary: 'A slipper clutch prevents rear wheel hop and maintains stability during aggressive downshifts.',
      howItWorks: 'When you downshift aggressively, the engine\'s back-torque can cause the rear wheel to lock momentarily. A slipper clutch has a one-way mechanism that allows the clutch plates to slip slightly under back-torque, preventing wheel hop.',
      pros: ['Safer braking and cornering', 'Smoother ride during aggressive riding', 'Less physical effort at clutch lever', 'Prevents rear wheel lockup'],
      cons: ['Slightly higher cost', 'Minimal maintenance increase', 'Not necessary for casual riding'],
      useCases: 'Essential for sports riding and track use. Nice-to-have for spirited street riding and touring. Not critical for daily commuting.',
      content: '# Slipper Clutch Technology\n\nOriginally developed for racing...',
      relatedConcepts: ['engine-braking', 'quick-shifter'],
    },
  })

  const engineBrakingConcept = await prisma.docsConcept.upsert({
    where: { slug: 'engine-braking' },
    update: {},
    create: {
      slug: 'engine-braking',
      title: 'Engine Braking',
      summary: 'Engine braking is the natural deceleration that occurs when you release the throttle without pulling the clutch.',
      howItWorks: 'When you close the throttle, the engine creates a vacuum that resists the rear wheel\'s rotation, slowing down the bike. This effect is stronger in lower gears.',
      pros: ['Saves brake pads and discs', 'Provides better control on downhill', 'More stable than using brakes alone', 'Natural and progressive deceleration'],
      cons: ['Can be too aggressive in low gears', 'May cause rear wheel lockup without slipper clutch', 'Less effective on high-displacement bikes'],
      useCases: 'Very useful for descending hills, approaching corners, and city riding. Combine with regular brakes for maximum control.',
      content: '# Understanding Engine Braking\n\nEngine braking is a natural phenomenon...',
      relatedConcepts: ['slipper-clutch', 'compression-braking'],
    },
  })

  console.log(`✅ Created 2 documentation concepts`)

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
