import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: <GuidesIcon />,
    title: 'Жергілікті гидтер',
    description: 'Тауда өскен, жолды жақсы білетін кәсіби гидтеріміз бен бірге жүресіз.',
    color: 'from-sunset-orange/20 to-sunset-orange/5',
    iconColor: 'text-sunset-orange',
  },
  {
    icon: <ComfortIcon />,
    title: 'Ыңғайлы саяхат',
    description: 'Жақсы жабдықталған автокөлік, ыңғайлы шатырлар және дәмді тамақ.',
    color: 'from-golden/20 to-golden/5',
    iconColor: 'text-golden',
  },
  {
    icon: <RouteIcon />,
    title: 'Сирек маршруттар',
    description: 'Туристік жолдардан алыста орналасқан бірегей, сирек барылатын жерлер.',
    color: 'from-forest-green/30 to-forest-green/5',
    iconColor: 'text-green-400',
  },
  {
    icon: <ShieldIcon />,
    title: 'Толық қауіпсіздік',
    description: 'Барлық топтарда алғашқы медициналық жәрдем жабдығы мен сақтандыру бар.',
    color: 'from-sunset-orange/20 to-sunset-orange/5',
    iconColor: 'text-sunset-orange',
  },
  {
    icon: <NatureIcon />,
    title: 'Табиғат тәжірибесі',
    description: 'Жай ғана саяхат емес — табиғатпен бірге болудың нағыз сезімі.',
    color: 'from-forest-green/30 to-forest-green/5',
    iconColor: 'text-green-400',
  },
]

export default function WhyChoose() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0e0b07 0%, #0f0d08 100%)' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sunset-orange/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(196,98,45,0.07)_0%,transparent_70%)]" />
      </div>

      {/* Mountain terrain decoration */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-10">
        <svg viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 200L120 120L280 160L440 80L600 140L760 60L920 110L1080 40L1240 90L1440 50V200H0Z" fill="#C4622D" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-medium tracking-[0.3em] text-sunset-orange uppercase mb-4">
            — Неге SHYRAQ —
          </span>
          <h2 className="section-heading mb-4">
            Бізді таңдаудың <span className="text-gradient">6 себебі</span>
          </h2>
          <p className="section-subheading max-w-xl mx-auto">
            Жай ғана тур емес — өмірде бір рет кездесетін тәжірибе
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <blockquote className="relative">
            <div className="text-5xl text-sunset-orange/30 font-display leading-none mb-2">"</div>
            <p className="text-sand/60 text-base md:text-lg font-display italic max-w-2xl mx-auto leading-relaxed">
              Тау — бұл жай ғана табиғат емес, бұл жаныңды тазартатын, ойыңды кеңейтетін,
              өзіңді танитын мекен.
            </p>
            <div className="mt-4 text-sunset-orange/60 text-sm tracking-widest">— SHYRAQ Team</div>
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`relative rounded-2xl p-6 bg-gradient-to-br ${feature.color} border border-white/8 group overflow-hidden`}
    >
      {/* Hover glow */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${feature.color} rounded-2xl`} />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center
          bg-gradient-to-br ${feature.color} border border-white/10
          ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}>
          {feature.icon}
        </div>

        <h3 className="text-sand font-semibold text-lg mb-2">{feature.title}</h3>
        <p className="text-sand/55 text-sm leading-relaxed">{feature.description}</p>
      </div>
    </motion.div>
  )
}

function GuidesIcon() {
  return <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
}
function ComfortIcon() {
  return <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
}
function RouteIcon() {
  return <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 000-7h-11a3.5 3.5 0 010-7H15"/><circle cx="18" cy="5" r="3"/></svg>
}
function ShieldIcon() {
  return <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
}
function GroupIcon() {
  return <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 018 0v2"/><path d="M2 20v-1a3 3 0 013-3h1M22 20v-1a3 3 0 00-3-3h-1"/><circle cx="5" cy="11" r="2.5"/><circle cx="19" cy="11" r="2.5"/></svg>
}
function NatureIcon() {
  return <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 8C8 10 5.9 16.17 3.82 19c1.18.5 2.56.72 3.64.72C11.5 19.72 13 13 17 8z"/><path d="M3.82 19c2 1.5 5.5 2 7.18-1"/></svg>
}
