import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

export default function About() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0e0b07 0%, #120d07 50%, #0e0b07 100%)' }}
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-golden/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-forest-green/10 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main image with parallax */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <motion.img
                src="/assets/assy2.jpg"
                alt="Ассы жайлауы"
                className="w-full h-full object-cover"
                style={{ y: imgY }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute bottom-6 left-6 glass-card p-4 max-w-[200px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sunset-orange/20 flex items-center justify-center flex-shrink-0">
                    <CompassIcon className="w-5 h-5 text-sunset-orange" />
                  </div>
                  <div>
                    <div className="text-golden font-bold text-lg">5 жыл</div>
                    <div className="text-sand/60 text-xs">Тау тәжірибесі</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Secondary image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="absolute -bottom-8 -right-6 w-44 h-52 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-sunset-orange/20 hidden md:block"
            >
              <img
                src="/assets/charyn.jpg"
                alt="Шарын шатқалы"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </motion.div>

            {/* Decorative corner line */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-sunset-orange/30 rounded-tl-2xl hidden md:block" />
          </motion.div>

          {/* Content column */}
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, x: 60 }}
            animate={headingInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="lg:pl-6"
          >
            <span className="inline-block text-xs font-medium tracking-[0.3em] text-sunset-orange uppercase mb-6">
              — Біз туралы —
            </span>

            <h2 className="section-heading mb-6 text-left">
              Табиғатпен бірге<br />
              <span className="text-gradient">жаңа өмір</span>
            </h2>

            <div className="w-16 h-0.5 bg-gradient-to-r from-sunset-orange to-transparent mb-8" />

            <div className="space-y-5 text-sand/65 text-base leading-relaxed">
              <p>
                SHYRAQ — бұл жай ғана тур компаниясы емес. Бұл Қазақстанның кең байтақ
                таулы өлкесіне деген терең сүйіспеншіліктен туған жоба.
              </p>
              <p>
                Біз сізге Шарын шатқалының алтын жартастарынан бастап, Көлсайдың
                мөлдір суларына дейінгі керемет маршруттарды ұсынамыз. Кәсіби
                гидтеріміз бен жылы ұжымымызбен бірге әр саяхат — ерекше оқиға.
              </p>
              <p>
                Кішкентай топтар, жеке қызмет және 100% қауіпсіздік —
                бұл SHYRAQ-тың негізгі ұстанымдары.
              </p>
            </div>

            {/* Feature points */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { icon: <ShieldIcon />, text: 'Кәсіби гидтер' },
                { icon: <HeartIcon />, text: 'Кішкентай топтар' },
                { icon: <StarIcon />, text: 'Ерекше маршруттар' },
                { icon: <MapIcon />, text: 'Қауіпсіз саяхат' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sunset-orange/10 flex items-center justify-center text-sunset-orange flex-shrink-0">
                    {icon}
                  </div>
                  <span className="text-sand/70 text-sm">{text}</span>
                </div>
              ))}
            </div>

            <motion.a
              href="#tours"
              className="btn-primary mt-10 inline-flex"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Турларды қарау
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CompassIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88" />
    </svg>
  )
}
function ShieldIcon() {
  return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
}
function HeartIcon() {
  return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
}
function StarIcon() {
  return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
}
function MapIcon() {
  return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1,6 1,22 8,18 16,22 23,18 23,2 16,6 8,2" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></svg>
}
