import * as m from 'motion/react-m';
import { type KeyboardEvent, useState } from 'react';

import { type DeliveryId, deliveryIds } from '@/content/structure';
import { useLanguage } from '@/shared/language';
import { Section } from '@/shared/Section';

import { DeliveryDrawing } from './DeliveryDrawing';

/** The deliveries as ARIA tabs: arrow keys, Home and End move between them. */
export function PrivateWork() {
  const { content } = useLanguage();
  const texts = content.privateWork;
  const [selected, setSelected] = useState<DeliveryId>('payments');

  const onKeyDown = (event: KeyboardEvent) => {
    const last = deliveryIds.length - 1;
    const current = deliveryIds.indexOf(selected);
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    const id = next === undefined ? undefined : deliveryIds[next];
    if (!id) return;
    event.preventDefault();
    setSelected(id);
    document.getElementById(`delivery-${id}`)?.focus();
  };

  const delivery = texts.items[selected];

  return (
    <Section id="work" title={texts.title} note={texts.note}>
      <div className="grid gap-8 md:grid-cols-[minmax(16rem,1fr)_2fr] md:gap-14">
        <div
          role="tablist"
          aria-label={texts.listLabel}
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="border-line flex flex-col border-l"
        >
          {deliveryIds.map((id) => (
            <button
              key={id}
              id={`delivery-${id}`}
              type="button"
              role="tab"
              aria-selected={id === selected}
              aria-controls="delivery-panel"
              tabIndex={id === selected ? 0 : -1}
              onClick={() => setSelected(id)}
              className="text-ink-muted hover:text-ink aria-selected:border-accent aria-selected:text-ink -ml-px min-h-12 border-l border-transparent py-2 pl-5 text-left text-lg transition-colors md:min-h-16 md:text-xl"
            >
              {texts.items[id].name}
            </button>
          ))}
        </div>

        <div
          id="delivery-panel"
          role="tabpanel"
          aria-labelledby={`delivery-${selected}`}
          tabIndex={0}
          className="bg-panel border-line grid content-between overflow-hidden rounded-2xl border md:min-h-[33rem]"
        >
          <m.div
            key={selected}
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 md:p-9 md:pb-2"
          >
            <p className="max-w-2xl text-xl leading-snug md:text-2xl">{delivery.built}</p>
            <p className="text-ink-muted mt-4 max-w-2xl">
              <span className="text-accent">{texts.resultLabel}: </span>
              {delivery.result}
            </p>
          </m.div>
          <DeliveryDrawing key={`${selected}-drawing`} id={selected} />
        </div>
      </div>
    </Section>
  );
}
