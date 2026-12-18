import AnimatedCounter from './AnimatedCounter';
import { useInView } from '../hooks/useInView';

const stats = [
  { label: 'Trusted by', value: 500, decimals: 0, suffix: '+', caption: 'Happy Plant Lovers' },
  { label: 'Reviews', value: 800, decimals: 0, suffix: '+', caption: 'Verified Reviews' },
  { label: 'Plants Sold', value: 350, decimals: 0, suffix: '+', caption: 'From Local Greenhouses' },
  { label: 'Rating', value: 4.9, decimals: 1, suffix: '★', caption: 'by Our Customers' },
];

const COUNT_DURATION = 2000;
const STAGGER = 150;

export default function StatsCards({ className = '' }: { className?: string }) {
  const [ref, inView] = useInView<HTMLDListElement>({ threshold: 0.3 });

  return (
    <dl ref={ref} className={`grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6 ${className}`}>
      {stats.map((s, i) => (
        <div
          key={s.label}
          className="flex flex-col items-center rounded-xl border border-white/70 bg-white/90 px-3 py-4 text-center shadow-glass backdrop-blur-md sm:py-5 lg:py-6"
        >
          <dt className="order-1 text-[11px] font-medium tracking-wide text-muted sm:text-xs">{s.label}</dt>
          <dd className="order-2 mt-1 font-serif text-[26px] leading-none font-semibold text-forest sm:text-[30px] lg:text-[34px]">
            <AnimatedCounter
              value={s.value}
              decimals={s.decimals}
              suffix={s.suffix}
              duration={COUNT_DURATION}
              delay={i * STAGGER}
              start={inView}
            />
          </dd>
          <dd className="order-3 mt-2 text-[11px] text-muted sm:text-xs">{s.caption}</dd>
        </div>
      ))}
    </dl>
  );
}
