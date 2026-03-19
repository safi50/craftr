'use client'

import { memo, Suspense, useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Inter } from 'next/font/google'
import { useSearchParams } from 'next/navigation'
import {
  BadgeCheck,
  Briefcase,
  ChevronDown,
  Clock3,
  LayoutGrid,
  Loader2,
  Map,
  MapPin,
  Plus,
  Search,
  SearchX,
  SlidersHorizontal,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { getOngoingJobFromDocumentCookie, type OngoingJobCookie } from '@/lib/job-session'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[600px] w-full items-center justify-center rounded-2xl bg-gray-100">
      <Loader2 className="h-7 w-7 animate-spin text-[#00BFA6]" />
    </div>
  ),
})

type Provider = {
  id: number
  name: string
  initials: string
  avatarColor: string
  category: string
  skills: string[]
  bio: string
  rating: number
  reviews: number
  distance: number
  price: number
  priceType: 'hr' | 'visit'
  jobsCompleted: number
  responseTime: string
  hireRate: number
  status: 'Available now' | null
  verified: boolean
  badge: 'Top rated' | 'New' | null
}

const getProviderAvatarImage = (providerId: number) =>
  `https://i.pravatar.cc/160?img=${(providerId % 70) + 1}`

const getProviderBannerImage = (providerId: number) =>
  `https://picsum.photos/seed/craftr-provider-${providerId}/600/240`

const mockProviders: Provider[] = [
  {
    id: 1,
    name: 'Mikael Virtanen',
    initials: 'MV',
    avatarColor: '#0D7C6B',
    category: 'Home repair',
    skills: ['Plumbing', 'Pipe fitting', 'Boiler repair'],
    bio: '10+ years fixing residential plumbing. Quick response, tidy work, fair prices.',
    rating: 4.9,
    reviews: 84,
    distance: 1.2,
    price: 55,
    priceType: 'hr',
    jobsCompleted: 127,
    responseTime: '~1h',
    hireRate: 96,
    status: 'Available now',
    verified: true,
    badge: 'Top rated',
  },
  {
    id: 2,
    name: 'Aino Mäkinen',
    initials: 'AM',
    avatarColor: '#7C3AED',
    category: 'Cleaning',
    skills: ['Deep cleaning', 'Move-out clean', 'Office'],
    bio: 'Professional cleaner since 2018. Eco-friendly products, detailed and thorough.',
    rating: 4.8,
    reviews: 63,
    distance: 2.4,
    price: 30,
    priceType: 'hr',
    jobsCompleted: 89,
    responseTime: '~30min',
    hireRate: 91,
    status: 'Available now',
    verified: true,
    badge: null,
  },
  {
    id: 3,
    name: 'Juha Korhonen',
    initials: 'JK',
    avatarColor: '#D97706',
    category: 'Auto & vehicles',
    skills: ['Tyre change', 'Car detailing', 'Minor repairs'],
    bio: 'Former mechanic, now independent. All tyre brands, same-day service available.',
    rating: 4.7,
    reviews: 41,
    distance: 3.1,
    price: 45,
    priceType: 'hr',
    jobsCompleted: 58,
    responseTime: '~2h',
    hireRate: 88,
    status: null,
    verified: true,
    badge: null,
  },
  {
    id: 4,
    name: 'Sofia Leinonen',
    initials: 'SL',
    avatarColor: '#BE185D',
    category: 'Beauty & wellness',
    skills: ['Haircut', 'Colour', 'Styling'],
    bio: 'Trained hairdresser offering home visits. All hair types welcome.',
    rating: 5,
    reviews: 27,
    distance: 0.8,
    price: 40,
    priceType: 'visit',
    jobsCompleted: 34,
    responseTime: '~45min',
    hireRate: 100,
    status: 'Available now',
    verified: true,
    badge: 'Top rated',
  },
  {
    id: 5,
    name: 'Petri Hämäläinen',
    initials: 'PH',
    avatarColor: '#0369A1',
    category: 'Home repair',
    skills: ['Painting', 'Wallpaper', 'Plastering'],
    bio: 'Interior painting specialist. Clean edges, no mess left behind.',
    rating: 4.6,
    reviews: 38,
    distance: 4.5,
    price: 38,
    priceType: 'hr',
    jobsCompleted: 51,
    responseTime: '~3h',
    hireRate: 85,
    status: null,
    verified: false,
    badge: null,
  },
  {
    id: 6,
    name: 'Emmi Tuominen',
    initials: 'ET',
    avatarColor: '#065F46',
    category: 'Gardening',
    skills: ['Lawn mowing', 'Pruning', 'Snow removal'],
    bio: 'Garden maintenance year-round. Own equipment, reliable and affordable.',
    rating: 4.8,
    reviews: 52,
    distance: 2.9,
    price: 25,
    priceType: 'hr',
    jobsCompleted: 74,
    responseTime: '~1h',
    hireRate: 92,
    status: null,
    verified: true,
    badge: null,
  },
  {
    id: 7,
    name: 'Toni Saarinen',
    initials: 'TS',
    avatarColor: '#9D174D',
    category: 'Device repair',
    skills: ['Phone repair', 'Laptop', 'Appliances'],
    bio: 'Electronics repair tech. Screen replacements, battery swaps, diagnostics.',
    rating: 4.5,
    reviews: 29,
    distance: 1.9,
    price: 50,
    priceType: 'hr',
    jobsCompleted: 43,
    responseTime: '~1h',
    hireRate: 87,
    status: 'Available now',
    verified: true,
    badge: 'New',
  },
  {
    id: 8,
    name: 'Laura Heikkinen',
    initials: 'LH',
    avatarColor: '#1D4ED8',
    category: 'Tutoring',
    skills: ['Math', 'Physics', 'Finnish'],
    bio: 'University student offering tutoring for high school and exam prep.',
    rating: 4.9,
    reviews: 18,
    distance: 1.1,
    price: 30,
    priceType: 'hr',
    jobsCompleted: 22,
    responseTime: '~2h',
    hireRate: 94,
    status: null,
    verified: false,
    badge: 'New',
  },
  {
    id: 9,
    name: 'Markus Järvinen',
    initials: 'MJ',
    avatarColor: '#047857',
    category: 'Moving & lifting',
    skills: ['Furniture moving', 'Packing', 'Assembly'],
    bio: 'Strong, careful, and efficient. Van available for larger moves.',
    rating: 4.7,
    reviews: 35,
    distance: 5.2,
    price: 35,
    priceType: 'hr',
    jobsCompleted: 49,
    responseTime: '~3h',
    hireRate: 89,
    status: null,
    verified: true,
    badge: null,
  },
  {
    id: 10,
    name: 'Katja Nieminen',
    initials: 'KN',
    avatarColor: '#7C3AED',
    category: 'Cleaning',
    skills: ['Regular cleaning', 'Laundry', 'Organizing'],
    bio: 'Thorough, trustworthy, and flexible. Regular clients welcome.',
    rating: 4.6,
    reviews: 44,
    distance: 3.7,
    price: 28,
    priceType: 'hr',
    jobsCompleted: 67,
    responseTime: '~2h',
    hireRate: 86,
    status: null,
    verified: true,
    badge: null,
  },
  {
    id: 11,
    name: 'Riku Lahti',
    initials: 'RL',
    avatarColor: '#B45309',
    category: 'Home repair',
    skills: ['Electrical', 'Light fitting', 'Sockets'],
    bio: 'Certified electrician for small jobs. No job too minor.',
    rating: 4.8,
    reviews: 56,
    distance: 2.1,
    price: 60,
    priceType: 'hr',
    jobsCompleted: 78,
    responseTime: '~1h',
    hireRate: 93,
    status: 'Available now',
    verified: true,
    badge: null,
  },
  {
    id: 12,
    name: 'Niina Koskinen',
    initials: 'NK',
    avatarColor: '#BE185D',
    category: 'Pet care',
    skills: ['Dog walking', 'Pet sitting', 'Grooming'],
    bio: 'Animal lover and experienced pet carer. Daily updates and photos included.',
    rating: 5,
    reviews: 31,
    distance: 0.6,
    price: 20,
    priceType: 'hr',
    jobsCompleted: 38,
    responseTime: '~30min',
    hireRate: 98,
    status: 'Available now',
    verified: true,
    badge: 'Top rated',
  },
]

const categories = [
  { id: 'all', label: 'All services' },
  { id: 'home repair', label: 'Home repair' },
  { id: 'cleaning', label: 'Cleaning' },
  { id: 'auto & vehicles', label: 'Auto & vehicles' },
  { id: 'beauty & wellness', label: 'Beauty & wellness' },
  { id: 'gardening', label: 'Gardening' },
  { id: 'device repair', label: 'Device repair' },
  { id: 'moving & lifting', label: 'Moving & lifting' },
  { id: 'tutoring', label: 'Tutoring' },
  { id: 'pet care', label: 'Pet care' },
] as const

const availabilityLabels = ['Available now', 'Today', 'This week'] as const

const sortOptions = ['Most relevant', 'Highest rated', 'Lowest price', 'Closest first', 'Most reviews'] as const

function BrowsePageFallback() {
  return <div className="min-h-screen bg-[#F8FAFB]" />
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<BrowsePageFallback />}>
      <BrowsePageContent />
    </Suspense>
  )
}

function BrowsePageContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') ?? ''

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [distance, setDistance] = useState(10)
  const [priceMin, setPriceMin] = useState(0)
  const [priceMax, setPriceMax] = useState(200)
  const [minRating, setMinRating] = useState<number | null>(null)
  const [availability, setAvailability] = useState<string[]>([])
  const [providerType, setProviderType] = useState<string[]>([])
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [selectedPin, setSelectedPin] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<(typeof sortOptions)[number]>('Most relevant')
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [loadingMore, setLoadingMore] = useState(false)
  const [loadingExtra, setLoadingExtra] = useState(false)
  const [searchQuery, setSearchQuery] = useState(query)
  const [ongoingJob, setOngoingJob] = useState<OngoingJobCookie | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setOngoingJob(getOngoingJobFromDocumentCookie())
  }, [])

  const availabilityLookup = useMemo(
    () => ({
      Today: new Set([1, 2, 4, 6, 7, 11, 12]),
      'This week': new Set([1, 2, 3, 4, 6, 8, 9, 10, 11, 12]),
    }),
    []
  )

  const filteredProviders = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    const matchesQuery = (provider: Provider) => {
      if (!normalizedQuery) return true
      return (
        provider.name.toLowerCase().includes(normalizedQuery) ||
        provider.category.toLowerCase().includes(normalizedQuery) ||
        provider.skills.some((skill) => skill.toLowerCase().includes(normalizedQuery)) ||
        provider.bio.toLowerCase().includes(normalizedQuery)
      )
    }

    const base = mockProviders.filter((provider) => {
      if (selectedCategory !== 'all' && provider.category.toLowerCase() !== selectedCategory.toLowerCase()) return false
      if (provider.distance > distance) return false
      if (provider.price < priceMin || provider.price > priceMax) return false
      if (minRating && provider.rating < minRating) return false
      if (availability.includes('Available now') && provider.status !== 'Available now') return false
      if (availability.includes('Today') && !availabilityLookup.Today.has(provider.id)) return false
      if (availability.includes('This week') && !availabilityLookup['This week'].has(provider.id)) return false
      if (providerType.includes('Verified identity') && !provider.verified) return false
      if (providerType.includes('Highly rated (4.5+)') && provider.rating < 4.5) return false
      if (!matchesQuery(provider)) return false
      return true
    })

    if (sortBy === 'Highest rated') {
      return [...base].sort((a, b) => b.rating - a.rating)
    }
    if (sortBy === 'Lowest price') {
      return [...base].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'Closest first') {
      return [...base].sort((a, b) => a.distance - b.distance)
    }
    if (sortBy === 'Most reviews') {
      return [...base].sort((a, b) => b.reviews - a.reviews)
    }

    return base
  }, [
    selectedCategory,
    distance,
    priceMin,
    priceMax,
    minRating,
    availability,
    providerType,
    sortBy,
    searchQuery,
    availabilityLookup,
  ])

  useEffect(() => {
    setPage(1)
    setSelectedPin(null)
  }, [filteredProviders.length])

  useEffect(() => {
    if (selectedPin !== null && selectedPin >= displayedProviders.length) {
      setSelectedPin(null)
    }
  }, [selectedPin, page])

  const displayedProviders = useMemo(() => {
    if (page === 1) return filteredProviders
    const extrasPerPage = 4
    const extraCount = (page - 1) * extrasPerPage
    const extras = Array.from({ length: extraCount }, (_, index) => {
      const base = filteredProviders[index % Math.max(1, filteredProviders.length)]
      if (!base) return null
      return {
        ...base,
        id: 1000 + index,
        name: `${base.name.split(' ')[0]} ${base.name.split(' ')[1]}+`,
      }
    }).filter((item): item is Provider => Boolean(item))
    return [...filteredProviders, ...extras]
  }, [filteredProviders, page])

  const activeFilters = useMemo(() => {
    const items: Array<{ key: string; label: string; onRemove: () => void }> = []

    if (selectedCategory !== 'all') {
      const current = categories.find((category) => category.id === selectedCategory)
      items.push({
        key: 'category',
        label: current?.label ?? selectedCategory,
        onRemove: () => setSelectedCategory('all'),
      })
    }
    if (distance !== 10) {
      items.push({
        key: 'distance',
        label: `Within ${distance} km`,
        onRemove: () => setDistance(10),
      })
    }
    if (priceMin !== 0 || priceMax !== 200) {
      items.push({
        key: 'price',
        label: `€${priceMin} – €${priceMax}`,
        onRemove: () => {
          setPriceMin(0)
          setPriceMax(200)
        },
      })
    }
    if (minRating) {
      items.push({
        key: 'rating',
        label: `${minRating}★ & above`,
        onRemove: () => setMinRating(null),
      })
    }
    availability.forEach((value) => {
      items.push({
        key: `availability-${value}`,
        label: value,
        onRemove: () => setAvailability((current) => current.filter((item) => item !== value)),
      })
    })
    providerType.forEach((value) => {
      items.push({
        key: `provider-type-${value}`,
        label: value === 'Verified identity' ? 'Verified only' : 'Highly rated only',
        onRemove: () => setProviderType((current) => current.filter((item) => item !== value)),
      })
    })
    if (searchQuery.trim()) {
      items.push({
        key: 'search',
        label: `Search: ${searchQuery.trim()}`,
        onRemove: () => setSearchQuery(''),
      })
    }

    return items
  }, [selectedCategory, distance, priceMin, priceMax, minRating, availability, providerType, searchQuery])

  const resetAllFilters = () => {
    setSelectedCategory('all')
    setDistance(10)
    setPriceMin(0)
    setPriceMax(200)
    setMinRating(null)
    setAvailability([])
    setProviderType([])
    setSearchQuery('')
    setSortBy('Most relevant')
  }

  const toggleMultiValue = (current: string[], setFn: (next: string[]) => void, value: string) => {
    if (current.includes(value)) {
      setFn(current.filter((item) => item !== value))
      return
    }
    setFn([...current, value])
  }

  const isAnyFilterActive = activeFilters.length > 0

  const handleLoadMore = () => {
    setLoadingMore(true)
    setLoadingExtra(true)
    setTimeout(() => {
      setPage((previous) => previous + 1)
      setLoadingMore(false)
    }, 1000)
    setTimeout(() => {
      setLoadingExtra(false)
    }, 1300)
  }

  const filterSections = (
    <>
      <section>
        <h3 className="mb-3 text-[14px] font-semibold text-[#1A1A2E]">Distance</h3>
        <label htmlFor="distance-range" className="sr-only">
          Maximum distance in kilometres
        </label>
        <div className="relative">
          <input
            id="distance-range"
            type="range"
            min={1}
            max={50}
            step={1}
            value={distance}
            onChange={(event) => setDistance(Number(event.target.value))}
            className="craftr-range-input"
            style={{
              background: `linear-gradient(to right, #00BFA6 0%, #00BFA6 ${((distance - 1) / 49) * 100}%, #E2E8F0 ${((distance - 1) / 49) * 100}%, #E2E8F0 100%)`,
            }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[12px] text-[#64748B]">
          <span>1 km</span>
          <span>50 km</span>
        </div>
        <p className="mt-2 text-center text-[13px] font-semibold text-[#00BFA6]">Within {distance} km</p>
      </section>

      <div className="my-4 border-t border-[#E2E8F0]" />

      <section>
        <h3 className="mb-3 text-[14px] font-semibold text-[#1A1A2E]">Price range</h3>
        <div className="relative pt-1">
          <div className="absolute top-[13px] right-0 left-0 h-1 rounded-full bg-[#E2E8F0]" />
          <div
            className="absolute top-[13px] h-1 rounded-full bg-[#00BFA6]"
            style={{
              left: `${(priceMin / 500) * 100}%`,
              width: `${((priceMax - priceMin) / 500) * 100}%`,
            }}
          />
          <label htmlFor="price-min" className="sr-only">
            Minimum price
          </label>
          <input
            id="price-min"
            type="range"
            min={0}
            max={500}
            step={5}
            value={priceMin}
            onChange={(event) => setPriceMin(Math.min(Number(event.target.value), priceMax - 5))}
            className="craftr-range-input craftr-range-overlay"
          />
          <label htmlFor="price-max" className="sr-only">
            Maximum price
          </label>
          <input
            id="price-max"
            type="range"
            min={0}
            max={500}
            step={5}
            value={priceMax}
            onChange={(event) => setPriceMax(Math.max(Number(event.target.value), priceMin + 5))}
            className="craftr-range-input craftr-range-overlay"
          />
        </div>
        <div className="mt-2 flex justify-between text-[12px] text-[#64748B]">
          <span>€0</span>
          <span>€500</span>
        </div>
        <p className="mt-2 text-center text-[13px] font-semibold text-[#00BFA6]">
          €{priceMin} – €{priceMax}
        </p>
      </section>

      <div className="my-4 border-t border-[#E2E8F0]" />

      <section>
        <h3 className="mb-2 text-[14px] font-semibold text-[#1A1A2E]">Minimum rating</h3>
        {[4, 3].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => setMinRating(rating)}
            className="flex w-full cursor-pointer items-center gap-2 py-2 text-left"
          >
            <span
              className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] ${
                minRating === rating ? 'border-[#00BFA6]' : 'border-[#E2E8F0]'
              }`}
              aria-hidden
            >
              {minRating === rating && <span className="h-2 w-2 rounded-full bg-[#00BFA6]" />}
            </span>
            <span className="flex items-center gap-1 text-[13px] text-[#1A1A2E]">
              {Array.from({ length: rating }).map((_, index) => (
                <Star key={index} className="h-3.5 w-3.5 fill-[#F5A623] text-[#F5A623]" />
              ))}
              <span>{rating}★ & above</span>
            </span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setMinRating(null)}
          className="flex w-full items-center gap-2 py-2 text-left text-[13px] text-[#64748B]"
        >
          <span
            className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] ${
              minRating === null ? 'border-[#00BFA6]' : 'border-[#E2E8F0]'
            }`}
            aria-hidden
          >
            {minRating === null && <span className="h-2 w-2 rounded-full bg-[#00BFA6]" />}
          </span>
          Any rating
        </button>
      </section>

      <div className="my-4 border-t border-[#E2E8F0]" />

      <section>
        <h3 className="mb-2 text-[14px] font-semibold text-[#1A1A2E]">Availability</h3>
        <div className="space-y-1">
          {availabilityLabels.map((label) => {
            const active = availability.includes(label)
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleMultiValue(availability, setAvailability, label)}
                className="flex w-full items-center gap-3 py-2 text-left"
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-[4px] border ${
                    active ? 'border-[#00BFA6] bg-[#00BFA6]' : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  {active && <span className="h-1.5 w-2.5 -translate-y-px rotate-[-45deg] border-b-2 border-l-2 border-white" />}
                </span>
                {label === 'Available now' ? (
                  <span className="flex items-center gap-2 text-[13px] text-[#1A1A2E]">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                    Available now
                  </span>
                ) : (
                  <span className="text-[13px] text-[#1A1A2E]">{label}</span>
                )}
              </button>
            )
          })}
        </div>
      </section>

      <div className="my-4 border-t border-[#E2E8F0]" />

      <section>
        <h3 className="mb-2 text-[14px] font-semibold text-[#1A1A2E]">Provider type</h3>
        <div className="space-y-1">
          {[
            { label: 'Verified identity', icon: <BadgeCheck className="h-3.5 w-3.5 text-[#00BFA6]" /> },
            { label: 'Highly rated (4.5+)', icon: <Star className="h-3.5 w-3.5 text-[#F5A623]" /> },
          ].map(({ label, icon }) => {
            const active = providerType.includes(label)
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleMultiValue(providerType, setProviderType, label)}
                className="flex w-full items-center gap-3 py-2 text-left"
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-[4px] border ${
                    active ? 'border-[#00BFA6] bg-[#00BFA6]' : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  {active && <span className="h-1.5 w-2.5 -translate-y-px rotate-[-45deg] border-b-2 border-l-2 border-white" />}
                </span>
                <span className="flex items-center gap-2 text-[13px] text-[#1A1A2E]">
                  {icon}
                  {label}
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )

  return (
    <div className={`${inter.className} min-h-screen bg-[#F8FAFB] text-[#1A1A2E]`}>
      <header className="sticky top-0 z-50 bg-white px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)] md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex h-[52px] items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-1.5 text-[#1A1A2E]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F4F1]">
                <Plus className="h-[14px] w-[14px] text-[#00BFA6]" />
              </span>
              <span className="flex items-center gap-1 text-[20px] font-bold">
                <span className="text-[#00BFA6]">
                  <Search className="h-[18px] w-[18px]" />
                </span>
                Craftr
              </span>
            </Link>

            <div className="hidden w-full max-w-[520px] md:block">
              <div className="group flex h-[42px] w-full items-center overflow-hidden rounded-xl border-[1.5px] border-[#E2E8F0] bg-[#F8FAFB] transition focus-within:border-[#00BFA6] focus-within:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]">
                <button
                  type="button"
                  className="flex h-full min-w-[130px] items-center gap-2 border-r border-[#E2E8F0] px-3 text-[14px] font-medium text-[#1A1A2E] transition hover:bg-[#F0F0F0]"
                >
                  <MapPin className="h-4 w-4 text-[#00BFA6]" />
                  Helsinki
                </button>
                <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
                  <Search className="h-4 w-4 text-[#64748B]" />
                  <input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search skills or services..."
                    className="h-full w-full bg-transparent text-[14px] text-[#1A1A2E] outline-none placeholder:text-[#64748B]"
                    aria-label="Search skills or services"
                  />
                </div>
                <button
                  type="button"
                  className="m-1 h-[34px] rounded-[9px] bg-[#00BFA6] px-4 text-[13px] font-semibold text-white transition hover:bg-[#009E8A]"
                >
                  Search
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileSearchOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#64748B] md:hidden"
                aria-label="Open search"
              >
                <Search className="h-4 w-4" />
              </button>
              <Link
                href="/post-job"
                className="inline-flex h-[44px] items-center gap-2 rounded-[10px] bg-[#00BFA6] px-6 text-[14px] font-semibold text-white transition hover:bg-[#009E8A]"
              >
                <Plus className="h-4 w-4" />
                Post a job
              </Link>
              <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-[#00BFA6] text-[12px] font-semibold text-white md:flex">
                SK
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="craftr-scrollbar-none flex flex-1 items-center gap-2 overflow-x-auto pb-0.5">
              {categories.map((category) => {
                const selected = selectedCategory === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`h-[34px] whitespace-nowrap rounded-full border-[1.5px] px-4 text-[13px] font-semibold transition ${
                      selected
                        ? 'border-[#00BFA6] bg-[#00BFA6] font-bold text-white'
                        : 'border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#00BFA6] hover:text-[#00BFA6]'
                    }`}
                  >
                    {category.label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(true)}
                className="relative flex h-[34px] items-center gap-1.5 rounded-full border-[1.5px] border-[#E2E8F0] bg-white px-3.5 text-[13px] font-semibold text-[#64748B] lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
                {isAnyFilterActive && (
                  <span className="absolute -top-1 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#00BFA6] text-[10px] font-semibold text-white">
                    {activeFilters.length}
                  </span>
                )}
              </button>

              <div className="flex items-center rounded-full border-[1.5px] border-[#E2E8F0] bg-[#F8FAFB] p-[3px]">
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={`flex h-[34px] w-[34px] items-center justify-center rounded-full transition ${
                    viewMode === 'list'
                      ? 'bg-white text-[#00BFA6] shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                      : 'text-[#64748B]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  aria-pressed={viewMode === 'map'}
                  className={`flex h-[34px] w-[34px] items-center justify-center rounded-full transition ${
                    viewMode === 'map'
                      ? 'bg-white text-[#00BFA6] shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                      : 'text-[#64748B]'
                  }`}
                >
                  <Map className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {isAnyFilterActive && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-3 flex flex-wrap gap-2"
              >
                {activeFilters.map((filter) => (
                  <span
                    key={filter.key}
                    className="inline-flex items-center rounded-full border border-[rgba(0,191,166,0.3)] bg-[#E6F4F1] px-3 py-1.5 text-[12px] font-semibold text-[#00BFA6]"
                  >
                    {filter.label}
                    <button
                      type="button"
                      onClick={filter.onRemove}
                      className="ml-1.5 rounded-full p-0.5 transition hover:bg-[#00BFA6] hover:text-white"
                      aria-label={`Remove ${filter.label} filter`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {activeFilters.length > 1 && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center rounded-full border border-[rgba(239,68,68,0.3)] bg-[#FEF2F2] px-3 py-1.5 text-[12px] font-semibold text-[#EF4444]"
                  >
                    Clear all filters
                    <X className="ml-1.5 h-3 w-3" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1400px] items-start gap-6 px-4 pt-6 pb-12 md:px-6">
        <aside className="craftr-filter-scroll sticky top-[140px] hidden max-h-[calc(100vh-160px)] w-[272px] flex-shrink-0 overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[2px_0_12px_rgba(0,0,0,0.06)] lg:block">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[#1A1A2E]">Filters</h2>
            {isAnyFilterActive && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-[13px] font-semibold text-[#00BFA6]"
              >
                Reset all
              </button>
            )}
          </div>
          <div className="my-3.5 border-t border-[#E2E8F0]" />
          {filterSections}
        </aside>

        <section className="min-w-0 flex-1">
          {ongoingJob && (
            <div className="mb-5 rounded-2xl border border-[#CDEFE8] bg-[#E6F4F1] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#0F6E56]">Ongoing job</p>
              <p className="mt-1 text-[17px] font-bold text-[#1A1A2E]">{ongoingJob.service}</p>
              <p className="mt-1 text-[13px] text-[#64748B]">
                Provider: {ongoingJob.providerName} · Ref: {ongoingJob.jobRef}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full border border-[#9FE1CB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F6E56]">
                  Status: ongoing
                </span>
                <span className="inline-flex rounded-full border border-[#9FE1CB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F6E56]">
                  Escrow: €{ongoingJob.total.toFixed(0)}
                </span>
                <Link
                  href="/job-live"
                  className="inline-flex rounded-full bg-[#00BFA6] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#009E8A]"
                >
                  View live status
                </Link>
              </div>
            </div>
          )}

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold text-[#1A1A2E]">Showing {displayedProviders.length} providers</p>
              <p className="text-[14px] text-[#64748B]">
                near Helsinki · {selectedCategory === 'all' ? 'All services' : categories.find((item) => item.id === selectedCategory)?.label}
              </p>
            </div>
            <div className="relative">
              <label htmlFor="sort-select" className="sr-only">
                Sort providers
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as (typeof sortOptions)[number])}
                className="h-[38px] appearance-none rounded-[10px] border-[1.5px] border-[#E2E8F0] bg-white py-0 pr-9 pl-3 text-[13px] font-medium text-[#1A1A2E] outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <SkeletonProviderCard key={index} />
              ))}
            </div>
          ) : filteredProviders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white px-5 py-20 text-center"
            >
              <SearchX className="mx-auto h-16 w-16 text-[#00BFA6] opacity-40" />
              <h3 className="mt-4 text-[20px] font-semibold text-[#1A1A2E]">No providers found nearby</h3>
              <p className="mx-auto mt-2 max-w-[400px] text-[15px] text-[#64748B]">
                Try expanding your search distance or adjusting your filters.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setDistance(25)}
                  className="h-11 rounded-[10px] bg-[#00BFA6] px-4 text-[14px] font-semibold text-white"
                >
                  Expand to 25 km
                </button>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="h-11 rounded-[10px] border border-[#E2E8F0] px-4 text-[14px] font-semibold text-[#1A1A2E]"
                >
                  Clear all filters
                </button>
              </div>
              <p className="mt-4 text-[14px] text-[#64748B]">
                Or post a job and let providers come to you{' '}
                <Link href="/post-job" className="font-medium text-[#00BFA6]">
                  Post a job →
                </Link>
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              {viewMode === 'list' ? (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
                    {displayedProviders.map((provider, index) => (
                      <ProviderCard key={`${provider.id}-${index}`} provider={provider} index={index} />
                    ))}
                    {loadingExtra &&
                      Array.from({ length: 4 }).map((_, index) => <SkeletonProviderCard key={`extra-${index}`} />)}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="map"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                >
                  <MapView
                    providers={displayedProviders}
                    selectedPin={selectedPin}
                    onSelectPin={setSelectedPin}
                    onHoverPin={setSelectedPin}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {!isLoading && filteredProviders.length > 0 && viewMode === 'list' && (
            <div className="pt-8 text-center">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#E2E8F0] bg-white px-8 text-[14px] font-semibold text-[#1A1A2E] transition hover:border-[#00BFA6] hover:text-[#00BFA6] disabled:opacity-70"
              >
                {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
                Load more providers
              </button>
              <p className="mt-3 text-[13px] text-[#64748B]">Showing {Math.min(displayedProviders.length, 47)} of 47 providers</p>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] px-4 py-4 text-center text-[13px] text-[#64748B] md:px-6">
        © {new Date().getFullYear()} Craftr. All rights reserved.
      </footer>

      <AnimatePresence>
        {mobileSearchOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSearchOpen(false)}
              className="fixed inset-0 z-[70] bg-black md:hidden"
              aria-label="Close search overlay"
            />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed inset-x-0 top-0 z-[71] bg-white p-4 md:hidden"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-11 flex-1 items-center gap-2 rounded-xl border-[1.5px] border-[#00BFA6] bg-[#F8FAFB] px-3">
                  <Search className="h-4 w-4 text-[#64748B]" />
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search skills or services..."
                    className="w-full bg-transparent text-[14px] text-[#1A1A2E] outline-none placeholder:text-[#64748B]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSearchOpen(false)}
                  className="flex h-11 items-center rounded-xl border border-[#E2E8F0] px-3 text-[13px] font-semibold text-[#1A1A2E]"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterDrawerOpen(false)}
              className="fixed inset-0 z-[99] bg-black lg:hidden"
              aria-label="Close filter drawer"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 bottom-0 left-0 z-[100] max-h-[85vh] overflow-y-auto rounded-t-[20px] bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.15)] lg:hidden"
            >
              <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-[#E2E8F0]" />
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-[16px] font-bold text-[#1A1A2E]">Filters</h2>
                  <button
                    type="button"
                    onClick={() => setFilterDrawerOpen(false)}
                    className="text-[13px] font-semibold text-[#64748B]"
                  >
                    Close
                  </button>
                </div>
                {filterSections}
              </div>
              <div className="sticky bottom-0 flex gap-3 border-t border-[#E2E8F0] bg-white px-5 py-4">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="h-12 flex-1 rounded-xl border border-[#E2E8F0] text-[14px] font-semibold text-[#1A1A2E]"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="h-12 flex-[2] rounded-xl bg-[#00BFA6] px-4 text-[14px] font-semibold text-white"
                >
                  Show {filteredProviders.length} results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

const ProviderCard = memo(function ProviderCard({
  provider,
  index,
}: {
  provider: Provider
  index: number
}) {
  const avatarImage = getProviderAvatarImage(provider.id)
  const bannerImage = getProviderBannerImage(provider.id)

  return (
    <motion.article
      role="article"
      aria-label={`${provider.name}, ${provider.category}, rated ${provider.rating} out of 5`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition hover:border-[#00BFA6] hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
    >
      <div className="relative h-[120px] overflow-hidden bg-[#243447]">
        <img
          src={bannerImage}
          alt={`${provider.name} banner`}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(15,25,35,0.2), rgba(15,25,35,0.55)), radial-gradient(rgba(0,191,166,0.08) 1px, transparent 1px)',
            backgroundSize: 'auto, 20px 20px',
          }}
        />
        <span className="absolute top-3 left-3 rounded-md bg-[rgba(0,0,0,0.5)] px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          {provider.category}
        </span>
        {provider.badge === 'Top rated' && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-[4px] bg-[rgba(245,166,35,0.9)] px-2 py-1 text-[10px] font-bold uppercase text-[#0F1923]">
            <Star className="h-2.5 w-2.5 fill-current" />
            Top rated
          </span>
        )}
        {provider.badge === 'New' && (
          <span className="absolute top-3 right-3 rounded-[4px] bg-[rgba(139,92,246,0.9)] px-2 py-1 text-[10px] font-bold uppercase text-white">
            New
          </span>
        )}
        {!provider.badge && provider.status === 'Available now' && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-[4px] bg-[rgba(34,197,94,0.9)] px-2 py-1 text-[10px] font-bold uppercase text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Available now
          </span>
        )}

        <div className="absolute bottom-3 left-4 h-14 w-14 rounded-full border-[3px] border-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
          <img
            src={avatarImage}
            alt={`${provider.name} profile`}
            className="h-full w-full rounded-full object-cover"
            loading="lazy"
          />
          {provider.verified && (
            <span className="absolute right-[-2px] bottom-[-2px] flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-white bg-[#00BFA6] text-white">
              <BadgeCheck className="h-2.5 w-2.5" />
            </span>
          )}
        </div>
      </div>

      <div className="p-4 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={`/providers/${provider.id}`} className="text-[16px] font-semibold text-[#1A1A2E] hover:text-[#00BFA6]">
              {provider.name}
            </Link>
            <p className="mt-1 flex items-center gap-1 text-[13px] text-[#64748B]">
              <MapPin className="h-3 w-3" />
              {provider.distance} km away
            </p>
          </div>
          <div className="flex items-center gap-1 text-[14px] font-semibold text-[#1A1A2E]">
            <Star className="h-4 w-4 fill-[#F5A623] text-[#F5A623]" />
            {provider.rating}
            <span className="text-[13px] font-normal text-[#64748B]">({provider.reviews})</span>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {provider.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#9FE1CB] bg-[#F0FDF9] px-2.5 py-1 text-[11px] font-semibold text-[#0F6E56]"
            >
              {skill}
            </span>
          ))}
        </div>

        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">{provider.bio}</p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p>
            <span className="text-[12px] text-[#64748B]">from </span>
            <span className="text-[18px] font-bold text-[#1A1A2E]">€{provider.price}</span>
            <span className="text-[12px] text-[#64748B]">/{provider.priceType === 'visit' ? 'visit' : 'hr'}</span>
          </p>
          <Link
            href={`/providers/${provider.id}`}
            className="inline-flex h-9 items-center rounded-lg bg-[#00BFA6] px-4 text-[13px] font-semibold text-white transition hover:scale-[1.02] hover:bg-[#009E8A]"
          >
            View profile
          </Link>
        </div>

        <div className="mt-3 border-t border-[#F0F0F0] pt-2.5">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1 text-[12px] text-[#1A1A2E]">
              <Briefcase className="h-[13px] w-[13px] text-[#64748B]" />
              <strong className="font-semibold">{provider.jobsCompleted}</strong>
              <span className="text-[#64748B]">jobs</span>
            </span>
            <span className="flex items-center gap-1 text-[12px] text-[#1A1A2E]">
              <Clock3 className="h-[13px] w-[13px] text-[#64748B]" />
              <strong className="font-semibold">{provider.responseTime}</strong>
            </span>
            <span className="flex items-center gap-1 text-[12px] text-[#1A1A2E]">
              <ThumbsUp className="h-[13px] w-[13px] text-[#64748B]" />
              <strong className="font-semibold">{provider.hireRate}%</strong>
              <span className="text-[#64748B]">hired</span>
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
})

function SkeletonProviderCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
      <div className="craftr-shimmer h-[120px] w-full" />
      <div className="relative p-4 pt-9">
        <div className="craftr-shimmer absolute top-[-20px] left-4 h-16 w-16 rounded-full" />
        <div className="craftr-shimmer h-4 w-3/5 rounded" />
        <div className="craftr-shimmer mt-2 h-3 w-2/5 rounded" />
        <div className="mt-3 flex gap-2">
          <div className="craftr-shimmer h-6 w-20 rounded-full" />
          <div className="craftr-shimmer h-6 w-24 rounded-full" />
        </div>
        <div className="craftr-shimmer mt-3 h-3 w-full rounded" />
        <div className="craftr-shimmer mt-2 h-3 w-2/3 rounded" />
        <div className="mt-4 flex justify-between">
          <div className="craftr-shimmer h-5 w-20 rounded" />
          <div className="craftr-shimmer h-9 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  )
}