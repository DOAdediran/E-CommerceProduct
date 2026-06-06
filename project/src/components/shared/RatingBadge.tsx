import { Star } from 'lucide-react';

export default function RatingBadge({ rate, count }: { rate: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1,2,3,4,5].map((i) => (
          <Star key={i} size={11} className={i <= Math.round(rate) ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'} />
        ))}
      </div>
      <span className="text-xs text-gray-500">{rate.toFixed(1)} ({count})</span>
    </div>
  );
}
