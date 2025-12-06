export interface NavItem {
  label: string
  path: string
}

export const navItems: NavItem[] = [
  { label: 'Hem', path: '/' },
  { label: 'Autogiro', path: '/autogiro' },
  { label: 'Gymkort', path: '/gymkort' },
  { label: 'Ordningsregler', path: '/ordningsregler' },
  { label: 'Om oss', path: '/om-oss' },
  { label: 'Kontakta oss', path: '/kontakta-oss' },
]
