import { cn } from '@/lib/utils'
export const Card = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn('glass gold-border rounded-3xl p-6', className)} {...p} />
export const Input = ({ className, ...p }: React.InputHTMLAttributes<HTMLInputElement>) => <input className={cn('h-11 w-full rounded-xl border border-line bg-transparent px-4 text-sm outline-none focus:border-gold-500', className)} {...p} />
export const Textarea = ({ className, ...p }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea className={cn('w-full rounded-xl border border-line bg-transparent p-4 text-sm outline-none focus:border-gold-500 resize-none', className)} {...p} />
export const Badge = ({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn('inline-flex items-center rounded-full border border-line px-3 py-1 text-xs text-muted', className)} {...p} />
