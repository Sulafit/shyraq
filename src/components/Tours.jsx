import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const WHATSAPP = 'https://wa.me/77066782162'

const tours = [
  {
    name: 'Charyn Canyon',
    nameKaz: 'Шарын шатқалы',
    image: '/assets/charyn.jpg',
    duration: '2 күн',
    groupSize: '8-15 адам',
    price: 'бағасын білу',
    difficulty: 'Орта',
    description: 'Қазақстанның Гранд каньоны — күн сәулесінде алтынданған керемет жартастар арасымен серуен.',
    tags: ['Каньон', 'Фото', 'Жаяу жүру'],
  },
  {
    name: 'Kolsai',
    nameKaz: 'Көлсай',
    image: '/assets/kolsai.jpg',
    duration: '3 күн',
    groupSize: '8-12 адам',
    price: 'бағасын білу',
    difficulty: 'Орта',
    description: 'Тяньшань тауларының қойнауындағы үш әсем тау көлі — таза ауа мен кристалды су.',
    tags: ['Көл', 'Тау', 'Кемпинг'],
  },
  {
    name: 'Assy Plateau',
    nameKaz: 'Ассы жайлауы',
    image: '/assets/assy.jpg',
    duration: '1 күн',
    groupSize: '10-20 адам',
    price: 'бағасын білу',
    difficulty: 'Оңай',
    description: 'Алматыдан жақын жердегі кең байтақ альпілік жайлауда салт аттылық және таңғы шық.',
    tags: ['Жайлау', 'Атпен жүру', 'Сала'],
  },
  {
    name: 'Qara Shatqal',
    nameKaz: 'Қара Шатқал',
    image: '/assets/kara-shatqal.jpg',
    duration: '2 күн',
    groupSize: '8-14 адам',
    price: 'бағасын білу',
    difficulty: 'Қиын',
    description: 'Батыс Тяньшань тауларының жасырын жерлері — қол жетпес аңғарлар мен таулы орман.',
    tags: ['Шатқал', 'Треккинг', 'Жабайы'],
  },
]

const difficultyColor = {
  'Оңай': 'text-green-400',
  'Орта': 'text-golden',
  'Қиын': 'text-sunset-orange',
}

export default function Tours() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' })

  return (
    <section id="tours" className="relative py-24 md:py-32 bg-[#0e0b07] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sunset-orange/30 to-transparent" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-sunset-orange/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-golden/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-medium tracking-[0.3em] text-sunset-orange uppercase mb-4">
            — Біздің Маршруттар —
          </span>
          <h2 className="section-heading mb-4">Танымал Турлар</h2>
          <p className="section-subheading max-w-xl mx-auto">
            Қазақстанның ең әдемі жерлерін кәсіби гидтермен зерттеңіз
          </p>
        </motion.div>

        {/* Tours grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {tours.map((tour, i) => (
            <TourCard key={tour.name} tour={tour} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-sand/50 text-sm mb-4">Арнайы тур іздеп жүрсіз бе?</p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Жеке маршрут жасату
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function TourCard({ tour, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={tour.image}
          alt={tour.nameKaz}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Tags */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
          {tour.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-sand/80 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Difficulty badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-xs font-medium ${difficultyColor[tour.difficulty]}`}>
            ● {tour.difficulty}
          </span>
        </div>

        {/* Tour name overlay at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-sand/60 text-xs font-medium tracking-wider uppercase mb-1">{tour.name}</p>
          <h3 className="text-sand text-xl font-display font-semibold">{tour.nameKaz}</h3>
        </div>
      </div>

      {/* Card body */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 border-t-0 rounded-b-2xl p-5">
        <p className="text-sand/60 text-sm leading-relaxed mb-4">{tour.description}</p>

        {/* Details row */}
        <div className="flex items-center gap-4 mb-5 text-xs text-sand/50">
          <span className="flex items-center gap-1">
            <ClockIcon className="w-3.5 h-3.5" />
            {tour.duration}
          </span>
          <span className="flex items-center gap-1">
            <UsersIcon className="w-3.5 h-3.5" />
            {tour.groupSize}
          </span>
        </div>

        {/* Book button */}
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl
                     bg-sunset-orange/15 border border-sunset-orange/30 text-sunset-warm text-sm font-medium
                     hover:bg-sunset-orange/25 hover:border-sunset-orange/60 transition-all duration-300
                     group-hover:shadow-[0_0_20px_rgba(196,98,45,0.3)]"
        >
          <span>Брондау / {tour.price}</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </motion.div>
  )
}

function ClockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  )
}

function UsersIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  )
}
