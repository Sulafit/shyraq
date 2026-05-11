import { motion } from 'framer-motion'

const WHATSAPP = 'https://wa.me/77066782162'
const INSTAGRAM = 'https://www.instagram.com/shyraqtour/'

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0805] border-t border-white/8">
      {/* Mountain silhouette decoration */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 60L80 40L160 50L280 20L400 45L520 15L640 38L760 10L880 35L1000 5L1120 30L1240 15L1360 35L1440 20V60H0Z" fill="#0e0b07" fillOpacity="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-sunset-orange/40">
                <img src="/assets/logo.jpg" alt="SHYRAQ" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-display font-bold tracking-[0.2em] text-sand">SHYRAQ</span>
            </div>
            <p className="text-sand/50 text-sm leading-relaxed mb-5">
              Қазақстанның таулы табиғатына кәсіби саяхат.
              Шырақпен бірге — ұмытылмас оқиға.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-sand/60 hover:text-sand hover:bg-white/15 transition-all duration-200"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-sand/60 hover:text-sand hover:bg-white/15 transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Tours column */}
          <div>
            <h4 className="text-sand/80 font-semibold text-sm tracking-wider uppercase mb-4">Маршруттар</h4>
            <ul className="space-y-2.5">
              {['Charyn Canyon', 'Kolsai', 'Kaindy', 'Assy Plateau', 'Qara Shatqal'].map(t => (
                <li key={t}>
                  <a href="#tours" className="text-sand/45 hover:text-sand text-sm transition-colors duration-200">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="text-sand/80 font-semibold text-sm tracking-wider uppercase mb-4">Байланыс</h4>
            <div className="space-y-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sand/50 hover:text-sand text-sm transition-colors group"
              >
                <WhatsAppIcon className="w-4 h-4 text-sunset-orange" />
                <span>+7 (706) 678-21-62</span>
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sand/50 hover:text-sand text-sm transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-golden" />
                <span>@shyraqtour</span>
              </a>
              <div className="flex items-center gap-2 text-sand/40 text-sm">
                <PinIcon className="w-4 h-4 text-sand/30" />
                <span>Алматы, Қазақстан</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-sand/30 text-xs">
            © {new Date().getFullYear()} SHYRAQ. Барлық құқықтар қорғалған.
          </p>
          <p className="text-sand/20 text-xs">
            Қазақстан таулары — мәңгілік сұлулық
          </p>
        </div>
      </div>
    </footer>
  )
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function PinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
