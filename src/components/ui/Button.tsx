import { forwardRef, ButtonHTMLAttributes } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost' | 'acid'
  size?: 'sm' | 'md'
}

const sizeStyles: Record<string, string> = {
  sm: 'h-[28px] px-3 min-w-[88px]',
  md: 'h-[32px] px-4 min-w-[120px]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'solid', size = 'md', ...props }, ref) => {
    const base = 'mono border border-solid border-current rounded-none transition-colors duration-150 ease-engineer disabled:opacity-50 disabled:pointer-events-none text-center whitespace-nowrap font-sans text-[12px] uppercase tracking-widest'
    let variantStyles = 'bg-white text-black'
    if (variant === 'outline') variantStyles = 'bg-transparent text-white'
    if (variant === 'ghost') variantStyles = 'bg-transparent text-text-secondary hover:text-white'
    if (variant === 'acid') variantStyles = 'bg-accent-green text-black'

    return (
      <button
        ref={ref}
        className={`${base} inline-flex items-center justify-center ${sizeStyles[size]} ${variantStyles} ${className}`}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
