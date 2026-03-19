'use client'

import { memo, useMemo, useState } from 'react'
import Link from 'next/link'
import { BadgeCheck, MapPin, Star } from 'lucide-react'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

type Provider = {
  id: number
  name: string
  initials: string
  avatarColor: string
  skills: string[]
  rating: number
  reviews: number
  distance: number
  price: number
  priceType: 'hr' | 'visit'
  verified: boolean
}

type MapViewProps = {
  providers: Provider[]
  selectedPin: number | null
  onSelectPin: (index: number | null) => void
  onHoverPin: (index: number | null) => void
}

const coordinates: [number, number][] = [
  [60.1699, 24.9384],
  [60.1723, 24.9412],
  [60.1651, 24.9356],
  [60.1743, 24.9301],
  [60.1621, 24.9445],
  [60.1678, 24.9478],
  [60.1812, 24.9234],
  [60.1589, 24.9512],
  [60.1756, 24.9178],
  [60.1634, 24.9389],
  [60.1701, 24.9267],
  [60.1845, 24.9423],
]

const createCustomIcon = (price: number, isSelected: boolean) =>
  L.divIcon({
    html: `<div style="
      width: 36px; height: 36px;
      background: ${isSelected ? '#009E8A' : '#00BFA6'};
      border-radius: 50%;
      border: 3px solid #ffffff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex; align-items: center; justify-content: center;
      font-family: Inter, sans-serif;
      font-size: 11px; font-weight: 700; color: #ffffff;
      cursor: pointer; transition: all 150ms ease;
    ">€${price}</div>`,
    className: '',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  })

function MapViewComponent({ providers, selectedPin, onSelectPin, onHoverPin }: MapViewProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const normalized = useMemo(
    () =>
      providers.map((provider, index) => ({
        provider,
        index,
        coords: coordinates[index % coordinates.length],
      })),
    [providers]
  )

  return (
    <div className="flex flex-col gap-4 xl:flex-row">
      <div className="min-w-0 flex-1">
        <div
          role="application"
          aria-label="Map showing provider locations"
          className="overflow-hidden rounded-2xl border border-[#E2E8F0]"
        >
          <MapContainer
            center={[60.1699, 24.9384]}
            zoom={13}
            zoomControl
            className="h-[400px] w-full md:h-[600px]"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {normalized.map(({ provider, index, coords }) => {
              const active = selectedPin === index || hoveredCard === index
              return (
                <Marker
                  key={`${provider.id}-${index}`}
                  position={coords}
                  icon={createCustomIcon(provider.price, active)}
                  eventHandlers={{
                    click: () => onSelectPin(index),
                  }}
                >
                  <Popup>
                    <div className="w-[240px] p-4">
                      <div className="flex gap-2.5">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-full text-[14px] font-bold text-white"
                          style={{ backgroundColor: provider.avatarColor }}
                        >
                          {provider.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-semibold text-[#1A1A2E]">{provider.name}</p>
                          <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#64748B]">
                            <Star className="h-3 w-3 fill-[#F5A623] text-[#F5A623]" />
                            {provider.rating} ({provider.reviews})
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#64748B]">
                            <MapPin className="h-3 w-3" />
                            {provider.distance} km away
                          </p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className="inline-flex rounded-full border border-[#9FE1CB] bg-[#F0FDF9] px-2 py-1 text-[11px] font-semibold text-[#0F6E56]">
                          {provider.skills[0]}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <p className="text-[14px] font-bold text-[#1A1A2E]">
                          from €{provider.price}/{provider.priceType === 'visit' ? 'visit' : 'hr'}
                        </p>
                        <Link href={`/providers/${provider.id}`} className="text-[12px] font-semibold text-[#00BFA6]">
                          View profile
                        </Link>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              )
            })}
          </MapContainer>
        </div>
      </div>

      <div className="hidden w-[30%] min-w-[280px] max-w-[360px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white xl:block">
        <div className="max-h-[600px] space-y-2 overflow-y-auto p-3">
          {normalized.map(({ provider, index }) => {
            const active = selectedPin === index || hoveredCard === index
            return (
              <button
                key={`mini-${provider.id}-${index}`}
                type="button"
                onMouseEnter={() => {
                  setHoveredCard(index)
                  onHoverPin(index)
                }}
                onMouseLeave={() => {
                  setHoveredCard(null)
                  onHoverPin(selectedPin)
                }}
                onClick={() => onSelectPin(index)}
                className={`flex h-20 w-full items-center gap-3 rounded-xl border bg-white px-3 text-left transition ${
                  active
                    ? 'border-[#00BFA6] shadow-[inset_3px_0_0_#00BFA6]'
                    : 'border-[#E2E8F0] hover:border-[#00BFA6]/50'
                }`}
              >
                <div
                  className="relative flex h-12 w-12 items-center justify-center rounded-full text-[13px] font-bold text-white"
                  style={{ backgroundColor: provider.avatarColor }}
                >
                  {provider.initials}
                  {provider.verified && (
                    <span className="absolute right-0 bottom-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#00BFA6] text-white">
                      <BadgeCheck className="h-2.5 w-2.5" />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#1A1A2E]">{provider.name}</p>
                  <span className="mt-0.5 inline-flex rounded-full border border-[#9FE1CB] bg-[#F0FDF9] px-2 py-0.5 text-[11px] font-semibold text-[#0F6E56]">
                    {provider.skills[0]}
                  </span>
                  <p className="mt-1 text-[13px] font-semibold text-[#1A1A2E]">
                    €{provider.price}/{provider.priceType === 'visit' ? 'visit' : 'hr'} ·
                    <span className="ml-1 text-[#64748B]">★ {provider.rating}</span>
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default memo(MapViewComponent)