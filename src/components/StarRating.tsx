import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  reviewCount?: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
}

export default function StarRating({
  rating,
  reviewCount,
  size = 'md',
  showCount = true,
}: StarRatingProps) {
  const starSize = size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rating)
          const partial = !filled && star === Math.ceil(rating) && rating % 1 > 0
          return (
            <span key={star} className="relative">
              <Star
                className={`${starSize} text-surface-3`}
                fill="currentColor"
                strokeWidth={0}
              />
              {(filled || partial) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? '100%' : `${(rating % 1) * 100}%` }}
                >
                  <Star
                    className={`${starSize} text-orange`}
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </span>
              )}
            </span>
          )
        })}
      </div>
      <span className={`${textSize} font-bold text-orange font-rajdhani`}>{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined && (
        <span className={`${textSize} text-text-muted font-rajdhani`}>
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  )
}
