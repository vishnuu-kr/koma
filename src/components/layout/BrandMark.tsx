interface BrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'h-4 w-4 rounded-[4.5px]',
  sm: 'h-5 w-5 rounded-[6px]',
  md: 'h-7 w-7 rounded-[8px]',
  lg: 'h-9 w-9 rounded-[10px]',
} as const;

export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center overflow-hidden bg-[#0A0A0A] shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src="/brand-mark.webp"
        alt=""
        width={96}
        height={96}
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover scale-[1.18]"
      />
    </span>
  );
}
