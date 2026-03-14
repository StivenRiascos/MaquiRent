'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Machinery } from '@/lib/types'
import { formatPrice } from '@/lib/mock-data'

interface LeafletMapProps {
  machinery: Machinery[]
  onMarkerClick?: (machinery: Machinery) => void
}

export default function LeafletMap({ machinery, onMarkerClick }: LeafletMapProps) {
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    // Initialize map centered on Putumayo, Colombia
    mapRef.current = L.map(mapContainerRef.current).setView([1.1494, -76.6519], 8)

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current)

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapRef.current) return

    // Clear existing markers
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapRef.current?.removeLayer(layer)
      }
    })

    // Custom icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          background-color: #d4a017;
          width: 36px;
          height: 36px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          border: 3px solid white;
        ">
          <svg style="transform: rotate(45deg); width: 18px; height: 18px; color: #1a1a1a;" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36],
    })

    // Add markers for each machinery
    machinery.forEach((item) => {
      const marker = L.marker([item.location.lat, item.location.lng], {
        icon: customIcon,
      })

      // Create popup content
      const popupContent = `
        <div style="min-width: 200px; font-family: system-ui, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #1a1a1a;">
            ${item.title}
          </h3>
          <p style="margin: 0 0 4px 0; font-size: 12px; color: #666;">
            ${item.brand} ${item.model}
          </p>
          <p style="margin: 0 0 8px 0; font-size: 12px; color: #666;">
            📍 ${item.location.municipality}
          </p>
          <p style="margin: 0; font-size: 16px; font-weight: 700; color: #d4a017;">
            ${formatPrice(item.pricePerDay)}<span style="font-size: 12px; font-weight: 400; color: #666;"> /dia</span>
          </p>
        </div>
      `

      marker.bindPopup(popupContent)

      marker.on('click', () => {
        if (onMarkerClick) {
          onMarkerClick(item)
        }
      })

      marker.addTo(mapRef.current!)
    })

    // Fit bounds if there are markers
    if (machinery.length > 0) {
      const bounds = L.latLngBounds(
        machinery.map((item) => [item.location.lat, item.location.lng])
      )
      mapRef.current.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [machinery, onMarkerClick])

  return (
    <div 
      ref={mapContainerRef} 
      className="h-full w-full"
      style={{ minHeight: '400px' }}
    />
  )
}
