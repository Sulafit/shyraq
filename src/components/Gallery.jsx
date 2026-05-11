import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const images = [
  { src: '/assets/charyn.jpg', alt: 'Шарын шатқалы', span: 'col-span-2 row-span-2', label: 'Шарын шатқалы' },
  { src: '/assets/kolsai.jpg', alt: 'Көлсай', span: 'col-span-1 row-span-1', label: 'Көлсай көлі' },
  { src: '/assets/assy.jpg', alt: 'Ассы', span: 'col-span-1 row-span-1', label: 'Ассы жайлауы' },
  { src: '/assets/kara-shatqal.jpg', alt: 'Қара Шатқал', span: 'col-span-1 row-span-2', label: 'Қара Шатқал' },
  { src: '/assets/charyn.jpg', alt: 'Шарын', span: 'col-span-1 row-span-1', label: 'Шарын аңғары' },
  { src: '/assets/kolsai2.jpg', alt: 'Көлсай', span: 'col-span-1 row-span-1', label: 'Көлсай көлі' },
  { src: '/assets/assy2.jpg', alt: 'Ассы 2', span: 'col-span-1 row-span-1', label: 'Ассы жайлауы' },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-[#0a0805] overflow-hidden">
      {/* Decorations */}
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
          <h2 className="section-heading mb-4">Табиғаттың сұлулығы</h2>
          <p className="section-subheading max-w-lg mx-auto">
            Қазақстан табиғатының ең сүлу сәттерін бізбен бөлісіңіз
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-auto gap-3 md:gap-4" style={{ gridAutoRows: '180px' }}>
          {images.map((img, i) => (
            <GalleryItem
              key={img.src}
              img={img}
              index={i}
              onClick={() => setSelected(img)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="w-full h-full object-contain rounded-2xl"
                style={{ maxHeight: '80vh' }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent rounded-b-2xl">
                <p className="text-sand font-display text-lg">{selected.label}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-sunset-orange flex items-center justify-center text-white hover:bg-sunset-warm transition-colors shadow-lg"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function GalleryItem({ img, index, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onClick={onClick}
      className={`${img.span} relative rounded-xl overflow-hidden cursor-pointer group`}
    >
      <motion.img
        src={img.src}
        alt={img.alt}
        className="w-full h-full object-cover"
        whileHover={{ scale: 1.07 }}
        transition={{ duration: 0.5 }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
      >
        <p className="text-sand text-sm font-medium">{img.label}</p>
      </motion.div>

      {/* Expand icon */}
      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </div>
    </motion.div>
  )
}
