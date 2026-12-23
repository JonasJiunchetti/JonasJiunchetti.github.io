import * as m from 'motion/react-m';

import { useLanguage } from '@/shared/language';

// Question, SQL and result recorded from the app running on its sample data.
const sql = [
  'SELECT product_type,',
  '  round(sum(revenue_generated)',
  '    ::numeric, 2) AS total_revenue',
  'FROM public.supply_chain_products',
  'GROUP BY product_type',
  'ORDER BY product_type',
];
const results = [
  { type: 'cosmetics', revenue: 161521.27 },
  { type: 'haircare', revenue: 174455.39 },
  { type: 'skincare', revenue: 241628.16 },
];
const highest = Math.max(...results.map(({ revenue }) => revenue));

export function BiBuilderDrawing() {
  const { content, language } = useLanguage();
  const texts = content.drawings;
  const format = new Intl.NumberFormat(language === 'pt' ? 'pt-BR' : 'en-US', {
    minimumFractionDigits: 2,
  });

  return (
    <div className="grid grid-cols-1 gap-4 text-sm">
      <p className="border-line bg-surface rounded-xl border px-4 py-3">{texts.ask}</p>
      <div className="border-line bg-surface rounded-xl border px-4 py-3">
        <pre className="text-ink-muted font-mono text-[0.6875rem] leading-relaxed whitespace-pre-wrap md:text-xs">
          {sql.join('\n')}
        </pre>
        <p className="text-accent mt-3 flex items-center gap-2 text-xs">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
            <path d="m3 8.5 3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.75" />
          </svg>
          {texts.validated}
        </p>
      </div>
      <div className="border-line bg-surface rounded-xl border px-4 py-4">
        <p className="mb-4 font-medium">{texts.chartTitle}</p>
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 text-xs">
          {results.map(({ type, revenue }, index) => (
            <div key={type} className="col-span-3 grid grid-cols-subgrid items-center">
              <span className="text-ink-muted">{type}</span>
              <m.span
                className="bg-accent h-5 origin-left rounded-r"
                style={{ width: `${(revenue / highest) * 100}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
              <span className="text-right tabular-nums">{format.format(revenue)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
