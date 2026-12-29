export type ButtonVariant = 'primary' | 'secondary' | 'accent'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-medium transition-colors'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'border-2 border-ink bg-white text-ink hover:bg-sun-soft',
  accent: 'bg-sun text-ink hover:bg-sun-soft',
}

export function buttonStyles(variant: ButtonVariant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`
}
