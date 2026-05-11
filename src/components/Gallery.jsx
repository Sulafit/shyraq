import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const locations = [
  {
    id: 'charyn',
    name: 'Шарын шатқалы',
    latin: 'Charyn Canyon',
    cover: '/assets/charyn.jpg',
    count: 1,
    photos: [
      { src: '/assets/charyn.jpg', caption: 'Шарын аңғары' },
    ],
  },
  {
    id: 'kolsai',
    name: 'Көлсай көлі',
    latin: 'Kolsai Lakes',
    cover: '/assets/kolsai.jpg',
    count: 2,
    photos: [
      { src: '/assets/kolsai.jpg', caption: 'Көлсай I' },
      { src: '/assets/kolsai2.jpg', caption: 'Көлсай II' },
    ],
  },
  {
    id: 'assy',
    name: 'Ассы жайлауы',
    latin: 'Assy Plateau',
    cover: '/assets/assy-sunset.jpg',
    count: 5,
    photos: [
      { src: '/assets/assy.jpg', caption: 'Ассы жайлауы' },
      { src: '/assets/assy2.jpg', caption: 'Альпілік шалғын' },
      { src: '/assets/assy-sunset.jpg', caption: 'Ассы күнбатысы' },
      { src: '/assets/assy-star1.jpg', caption: 'Жұлдызды аспан I' },
      { src: '/assets/assy-star2.jpg', caption: 'Жұлдызды аспан II' },
    ],
  },
  {
    id: 'kara',
    name: 'Қара Шатқал',
    latin: 'Qara Shatqal',
    cover: '/assets/kara-shatqal.jpg',
    count: 1,
    photos: [
      { src: '/assets/kara-shatqal.jpg', caption: 'Қара Шатқал' },
    ],
  },
  {
    id: 'tungi',
    name: 'Түнгі қала',
    latin: 'Night City',
    cover: '/assets/tungi-guitar.jpg',
    count: 4,
    photos: [
      { src: '/assets/tungi-location.jpg', caption: 'Түнгі қала' },
      { src: '/assets/tungi-road.jpg', caption: 'Жол' },
      { src: '/assets/tungi-view.jpg', caption: 'Алматы көрінісі' },
      { src: '/assets/tungi-guitar.jpg', caption: 'Гитарамен ән кеші' },
    ],
  },
]

export default function Gallery() {
  const [activeLocation, setActiveLocation] = useState(null)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  const openLocation = (location, photoIndex = 0) => {
    setActiveLocation(location)
    setActivePhotoIndex(photoIndex)
  }

  const closeLocation = () => setActiveLocation(null)

  const nextPhoto = () =>
    setActivePhotoIndex(i => (i + 1) % activeLocation.photos.length)
  const prevPhoto = () =>
    setActivePhotoIndex(i => (i - 1 + activeLocation.photos.length) % activeLocation.photos.length)

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-[#0a0805] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-golden/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sunset-orange/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-medium tracking-[0.3em] text-golden uppercase mb-4">
            — Фотогалерея —
          </span>
          <h2 className="section-heading mb-4">Локациялар бойынша</h2>
          <p className="section-subheading max-w-lg mx-auto">
            Локацияны таңдаңыз — барлық фотоларды көріңіз
          </p>
        </motion.div>

        {/* Location Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {locations.map((loc, i) => (
            <LocationCard
              key={loc.id}
              location={loc}
              index={i}
              onOpen={() => openLocation(loc, 0)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col"
            onClick={closeLocation}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-4 border-b border-white/10 flex-shrink-0"
              onClick={e => e.stopPropagation()}
            >
              <div>
                <h3 className="text-sand font-display text-xl font-semibold">
                  {activeLocation.name}
                </h3>
                <p className="text-sand/40 text-sm">
                  {activePhotoIndex + 1} / {activeLocation.photos.length}
                </p>
              </div>
              <button
                onClick={closeLocation}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sand transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Main photo */}
            <div
              className="flex-1 flex items-center justify-center relative px-4 py-4 min-h-0"
              onClick={e => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhotoIndex}
                  src={activeLocation.photos[activePhotoIndex].src}
                  alt={activeLocation.photos[activePhotoIndex].caption}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
                  style={{ maxHeight: 'calc(100vh - 200px)' }}
                />
              </AnimatePresence>

              {/* Prev / Next arrows */}
              {activeLocation.photos.length > 1 && (
                <>
                  <button
                    onClick={prevPhoto}
                    className="absolute left-4 md:left-8 w-10 h-10 rounded-full bg-black/50 border border-white/15 hover:bg-black/70 flex items-center justify-center text-sand transition-all"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    onClick={nextPhoto}
                    className="absolute right-4 md:right-8 w-10 h-10 rounded-full bg-black/50 border border-white/15 hover:bg-black/70 flex items-center justify-center text-sand transition-all"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Caption + Thumbnails */}
            <div
              className="flex-shrink-0 px-6 pb-5"
              onClick={e => e.stopPropagation()}
            >
              <p className="text-sand/60 text-sm text-center mb-3">
                {activeLocation.photos[activePhotoIndex].caption}
              </p>
              {activeLocation.photos.length > 1 && (
                <div className="flex items-center justify-center gap-2 overflow-x-auto scrollbar-hide">
                  {activeLocation.photos.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200
                        ${idx === activePhotoIndex ? 'border-sunset-orange scale-105' : 'border-white/15 opacity-50 hover:opacity-80'}`}
                    >
                      <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function LocationCard({ location, index, onOpen }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={onOpen}
    >
      {/* Stacked cards illusion */}
      <div className="relative h-64" style={{ perspective: '800px' }}>
        {/* Bottom card */}
        <motion.div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{ zIndex: 1 }}
          initial={{ rotate: -8, y: 10, x: 8 }}
          whileHover={{ rotate: -13, y: 14, x: 14, transition: { duration: 0.3 } }}
        >
          <img
            src={location.photos[Math.min(2, location.photos.length - 1)]?.src || location.cover}
            alt=""
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
        {/* Middle card */}
        {location.photos.length > 1 && (
          <motion.div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{ zIndex: 2 }}
            initial={{ rotate: 5, y: 6, x: -7 }}
            whileHover={{ rotate: 9, y: 8, x: -13, transition: { duration: 0.3 } }}
          >
            <img
              src={location.photos[Math.min(1, location.photos.length - 1)]?.src || location.cover}
              alt=""
              className="w-full h-full object-cover brightness-60"
            />
            <div className="absolute inset-0 bg-black/20" />
          </motion.div>
        )}
        {/* Top card — main */}
        <motion.div
          className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
          style={{ zIndex: 3 }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
          <motion.img
            src={location.cover}
            alt={location.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-transparent group-hover:bg-black/10 transition-colors duration-300" />

          {/* Photo count badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/15">
            <svg className="w-3.5 h-3.5 text-sand/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21,15 16,10 5,21"/>
            </svg>
            <span className="text-sand/80 text-xs font-medium">{location.count}</span>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-sand/50 text-xs tracking-widest uppercase mb-0.5">{location.latin}</p>
            <h3 className="text-sand font-display text-xl font-semibold">{location.name}</h3>

            {/* Open hint */}
            <div className="flex items-center gap-1.5 mt-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
              <span className="text-golden text-xs">Ашу</span>
              <svg className="w-3.5 h-3.5 text-golden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
