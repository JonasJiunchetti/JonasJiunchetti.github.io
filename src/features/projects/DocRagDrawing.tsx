import * as m from 'motion/react-m';

import { useLanguage } from '@/shared/language';

function Citation({ number }: { number: number }) {
  return (
    <span className="bg-accent text-surface ml-1 inline-grid shrink-0 size-5 place-items-center rounded-full align-text-bottom text-xs font-medium">
      {number}
    </span>
  );
}

export function DocRagDrawing() {
  const { content } = useLanguage();
  const texts = content.drawings;
  const sources = [texts.docSourceOne, texts.docSourceTwo];

  return (
    <div className="grid grid-cols-1 gap-5 text-sm md:text-base">
      <p className="bg-line ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-4 py-3">
        {texts.docQuestion}
      </p>
      <p className="border-line bg-surface max-w-[92%] rounded-2xl rounded-bl-sm border px-4 py-3 leading-relaxed">
        {texts.docAnswerStart}
        <Citation number={1} />
        {texts.docAnswerEnd}
        <Citation number={2} />
      </p>
      <div>
        <p className="text-ink-muted mb-2 text-sm">{texts.docSources}</p>
        <div className="grid gap-2">
          {sources.map((source, index) => (
            <m.p
              key={index}
              initial={{ x: 24 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="border-line bg-surface flex items-center gap-2 rounded-xl border px-3 py-2.5 font-mono text-xs"
            >
              <Citation number={index + 1} />
              {source}
            </m.p>
          ))}
        </div>
      </div>
    </div>
  );
}
