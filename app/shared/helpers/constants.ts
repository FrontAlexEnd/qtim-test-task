export const BLOG = {
  PAGE_SIZE: 8,
  PREVIEW_LINES: 3,
  IMAGE_PLACEHOLDER: '/images/article-placeholder.svg',
} as const

/* алиас для composable */
export const ARTICLE_IMAGE_PLACEHOLDER = BLOG.IMAGE_PLACEHOLDER

export const CONTACT = {
  phone: '+7 (920) 278—00—68',
  email: 'qtim@agency.com',
  offices: [
    { label: 'Office in Russia', address: '139 Ruben Station Lake Drew, NM 52675' },
    { label: 'Office in Dubai', address: '139 Ruben Station Lake Drew, NM 52675' },
  ],
} as const

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Telegram', href: '#' },
] as const

export const LEGAL_LINKS = [
  { label: 'Behance', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Privacy Policy', href: '#' },
] as const