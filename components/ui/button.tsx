import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
const v = cva('inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition active:scale-[.97] disabled:opacity-50 disabled:pointer-events-none', {
  variants: {
    variant: {
      gold: 'bg-gradient-to-b from-gold-300 to-gold-500 text-black shadow-gold hover:brightness-105',
      glass: 'glass hover:bg-white/10',
      ghost: 'hover:bg-black/5 dark:hover:bg-white/10',
      outline: 'border border-line hover:bg-black/5 dark:hover:bg-white/10',
    },
    size: { sm: 'h-8 px-3', md: 'h-10 px-5', lg: 'h-12 px-7 text-base' },
  },
  defaultVariants: { variant: 'gold', size: 'md' },
})
export function Button({ className, variant, size, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof v>) {
  return <button className={cn(v({ variant, size }), className)} {...p} />
}
export const buttonClass = (o: VariantProps<typeof v> = {}, extra = '') => cn(v(o), extra)
