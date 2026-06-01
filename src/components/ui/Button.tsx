import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'sage'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => {
    const base =
      'font-body font-semibold rounded-full transition-all duration-250 cursor-pointer border-none inline-flex items-center justify-center tracking-wide'

    const variants = {
      primary:
        'bg-terra text-white shadow-[0_6px_18px_rgba(192,85,59,0.28)] hover:bg-terra-deep hover:-translate-y-px',
      ghost:
        'bg-transparent text-ink border-[1.5px] border-ink hover:bg-ink hover:text-cream',
      sage:
        'bg-[rgba(110,126,99,0.12)] text-sage hover:bg-[rgba(110,126,99,0.22)]',
    }

    const sizes = {
      sm: 'text-xs px-4 py-2',
      md: 'text-sm px-6 py-3',
      lg: 'text-sm px-6 py-4',
    }

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
