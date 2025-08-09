import Link from 'next/link'
import { MapPin, DollarSign, Users, Star, Heart, Eye } from 'lucide-react'
import { useState } from 'react'

export default function PropertyCard({ property }) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const toggleFavorite = (e) => {
    e.preventDefault()
    setIsFavorited(!isFavorited)
  }

  const nextImage = (e) => {
    e.preventDefault()
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    )
  }

  const prevImage = (e) => {
    e.preventDefault()
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    )
  }

  return (
    <Link href={`/property/${property.id}`}>
      <div className="card group cursor-pointer hover:scale-105 transition-all duration-300">
        {/* Image Gallery */}
        <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ←
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                →
              </button>
              
              {/* Image Indicators */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1 space-x-reverse">
                {property.images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-2 left-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          >
            <Heart
              size={16}
              className={isFavorited ? 'text-red-500 fill-current' : 'text-gray-600'}
            />
          </button>

          {/* Type Badge */}
          <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-xs font-medium">
            {property.type}
          </div>
        </div>

        {/* Property Info */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-text-main group-hover:text-primary transition-colors">
            {property.title}
          </h3>

          <div className="flex items-center space-x-2 space-x-reverse text-gray-600">
            <MapPin size={16} />
            <span className="text-sm">{property.area}, {property.city}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 space-x-reverse">
              <DollarSign size={16} className="text-primary" />
              <span className="text-lg font-bold text-primary">
                {property.price} جنيه/شهر
              </span>
            </div>

            {property.rating && (
              <div className="flex items-center space-x-1 space-x-reverse">
                <Star size={14} className="text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">{property.rating}</span>
              </div>
            )}
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {property.amenities.slice(0, 3).map((amenity, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                >
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                  +{property.amenities.length - 3} المزيد
                </span>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center space-x-2 space-x-reverse text-gray-500">
              <Users size={14} />
              <span className="text-xs">
                {property.maxOccupants ? `${property.maxOccupants} أشخاص` : 'غير محدد'}
              </span>
            </div>
            
            <div className="flex items-center space-x-1 space-x-reverse text-gray-500">
              <Eye size={14} />
              <span className="text-xs">{property.views || 0} مشاهدة</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
