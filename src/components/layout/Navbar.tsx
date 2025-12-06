import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Dumbbell } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems } from '@/data/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 border-b transition-[background,box-shadow,border-color] duration-500',
          isScrolled
            ? 'bg-background/95 backdrop-blur-xl shadow-2xl shadow-primary/5 border-primary/10'
            : 'bg-gradient-to-b from-background/80 to-transparent border-transparent'
        )}
      >
        {/* Accent line at top */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
        
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 group">
              <motion.div
                className="relative flex items-center gap-3"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/40 to-primary-dark/40 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img
                    src="/images/GymLogo.jpg"
                    alt="Active Morgongåva"
                    className="relative h-11 w-auto rounded-lg ring-1 ring-white/10 group-hover:ring-primary/30 transition-all duration-300"
                  />
                </div>
                <div className="hidden md:block">
                  <span className="text-base font-bold text-white group-hover:text-primary transition-colors duration-300">
                    Active
                  </span>
                  <span className="block text-xs text-gray-400 -mt-0.5">Morgongåva</span>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden lg:flex items-center flex-1 justify-center">
              <div className="flex items-center bg-surface/50 backdrop-blur-sm rounded-full px-1.5 py-1 border border-white/5">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative group"
                  >
                    <motion.div
                      className={cn(
                        'relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full',
                        location.pathname === item.path
                          ? 'text-background'
                          : 'text-gray-300 hover:text-white'
                      )}
                    >
                      {location.pathname === item.path && (
                        <motion.div
                          layoutId="navbar-pill"
                          className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light rounded-full"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </motion.div>
                    {location.pathname !== item.path && (
                      <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    )}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* CTA Button */}
            <Link
              to="/gymkort"
              className="hidden lg:block flex-shrink-0 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light rounded-full transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-background">
                <Dumbbell size={16} className="group-hover:rotate-12 transition-transform duration-300" />
                Bli medlem
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-gray-300 hover:text-primary bg-surface/50 hover:bg-surface border border-white/5 hover:border-primary/20 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-background/90 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-80 bg-gradient-to-b from-surface to-background border-l border-primary/10 shadow-2xl shadow-primary/5"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
              
              <div className="pt-24 px-6">
                {/* Logo in mobile menu */}
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/10">
                  <img
                    src="/images/GymLogo.jpg"
                    alt="Active Morgongåva"
                    className="h-10 w-auto rounded-lg"
                  />
                  <div>
                    <span className="text-lg font-bold text-white">Active</span>
                    <span className="block text-xs text-gray-400 -mt-0.5">Morgongåva</span>
                  </div>
                </div>
                
                <nav className="space-y-1">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={item.path}
                        onClick={closeMobileMenu}
                        className={cn(
                          'group flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-300',
                          location.pathname === item.path
                            ? 'bg-gradient-to-r from-primary/20 to-transparent text-primary border-l-2 border-primary'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white hover:pl-5'
                        )}
                      >
                        <span>{item.label}</span>
                        {location.pathname === item.path && (
                          <motion.div
                            layoutId="mobile-indicator"
                            className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                          />
                        )}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                
                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 pt-6 border-t border-white/10"
                >
                  <Link
                    to="/gymkort"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-gradient-to-r from-primary to-primary-light text-background font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
                  >
                    <Dumbbell size={18} />
                    Bli medlem idag
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
