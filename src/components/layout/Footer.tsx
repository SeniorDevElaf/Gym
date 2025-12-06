import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <img
              src="/images/GymLogo.jpg"
              alt="Active Morgongåva"
              className="h-16 w-auto rounded-lg"
            />
            <p className="text-gray-400 text-sm">
              GYM & MOTION - Träning för alla! Öppet dygnet runt för din bekvämlighet.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Snabblänkar</h3>
            <ul className="space-y-2">
              {[
                { label: 'Hem', path: '/' },
                { label: 'Autogiro', path: '/autogiro' },
                { label: 'Gymkort', path: '/gymkort' },
                { label: 'Ordningsregler', path: '/ordningsregler' },
                { label: 'Om oss', path: '/om-oss' },
                { label: 'Kontakta oss', path: '/kontakta-oss' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>info@activemorgongava.se</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p>Ekonomi, Gymkort: Mathias</p>
                  <p>070-7585905</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p>Gymfrågor: Sanna</p>
                  <p>076-9493456</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Address & Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4">Besök oss</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p>Stationsvägen 8</p>
                  <p>74434 Morgongåva</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Öppet 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-surface-light">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Active Morgongåva. Alla rättigheter förbehållna.
            </p>
            <p className="text-gray-500 text-sm">
              Mvh Sanna & Mathias
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
