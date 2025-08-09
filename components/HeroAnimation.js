import { useEffect, useState } from 'react'

export default function HeroAnimation() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className={`relative w-full h-96 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
      {/* Main Building */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-48 bg-white rounded-t-lg shadow-2xl animate-slide-up">
        {/* Building Details */}
        <div className="grid grid-cols-3 gap-1 p-2">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-6 h-6 bg-accent/20 rounded animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-12 bg-primary rounded-t-lg" />
      </div>

      {/* Side Buildings */}
      <div className="absolute bottom-0 left-8 w-20 h-32 bg-secondary rounded-t-lg shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="grid grid-cols-2 gap-1 p-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-primary/20 rounded animate-pulse" style={{ animationDelay: `${(i + 9) * 0.1}s` }} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 right-8 w-24 h-36 bg-highlight rounded-t-lg shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <div className="grid grid-cols-2 gap-1 p-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-accent/30 rounded animate-pulse" style={{ animationDelay: `${(i + 13) * 0.1}s` }} />
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-8 left-12 w-8 h-8 bg-primary rounded-full animate-bounce-gentle" style={{ animationDelay: '1s' }}>
        <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">📚</div>
      </div>

      <div className="absolute top-16 right-16 w-6 h-6 bg-accent rounded-full animate-bounce-gentle" style={{ animationDelay: '1.5s' }}>
        <div className="w-full h-full flex items-center justify-center text-white text-xs">🎓</div>
      </div>

      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-secondary rounded-full animate-bounce-gentle" style={{ animationDelay: '2s' }}>
        <div className="w-full h-full flex items-center justify-center text-text-main text-sm font-bold">🏠</div>
      </div>

      {/* Background Circles */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full animate-pulse" />
      <div className="absolute bottom-12 right-0 w-24 h-24 bg-accent/10 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
    </div>
  )
}
