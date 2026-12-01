interface BrandLoaderProps {
  label: string
  className?: string
}

export default function BrandLoader({ label, className = '' }: BrandLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 text-center ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="brand-loader-mark relative flex h-20 w-20 items-center justify-center">
        <span className="brand-loader-ring absolute inset-0 rounded-full border border-gray-300" />
        <img src="/logo.svg" alt="" className="relative h-14 w-14" />
      </div>
      <span className="text-sm text-gray-600">{label}</span>
    </div>
  )
}
