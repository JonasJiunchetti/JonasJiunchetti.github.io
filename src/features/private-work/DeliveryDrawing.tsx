import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

import type { DeliveryId } from '@/content/structure';

const LINE = 'var(--color-ink-muted)';
const ACCENT = 'var(--color-accent)';
const PANEL = 'var(--color-panel)';

/** A line that draws itself once. */
function Stroke({ d, delay = 0, accent }: { d: string; delay?: number; accent?: boolean }) {
  return (
    <m.path
      d={d}
      stroke={accent ? ACCENT : LINE}
      strokeWidth={accent ? 2 : 1}
      strokeOpacity={accent ? 1 : 0.55}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.9, delay, ease: 'easeInOut' }}
    />
  );
}

function Box({ x, y, w, h, on }: { x: number; y: number; w: number; h: number; on?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="8"
      fill={on ? 'rgb(168 239 225 / 0.12)' : PANEL}
      stroke={on ? ACCENT : LINE}
      strokeOpacity={on ? 1 : 0.55}
    />
  );
}

/** A placeholder for a line of text. */
function Bar({ x, y, w, on }: { x: number; y: number; w: number; on?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height="6"
      rx="3"
      fill={on ? ACCENT : LINE}
      opacity={on ? 1 : 0.4}
    />
  );
}

const drawings: Record<DeliveryId, ReactNode> = {
  // One checkout, one interface, three providers.
  payments: (
    <>
      <Stroke d="M190 130H270" accent />
      <Stroke d="M330 130C400 130 390 50 460 50" delay={0.4} />
      <Stroke d="M330 130H460" delay={0.4} accent />
      <Stroke d="M330 130C400 130 390 210 460 210" delay={0.4} />
      <Box x={60} y={75} w={130} h={110} />
      <Bar x={78} y={95} w={60} />
      <Bar x={78} y={111} w={92} />
      <rect x="78" y="146" width="94" height="22" rx="11" fill={ACCENT} />
      <circle cx="300" cy="130" r="30" fill={PANEL} stroke={ACCENT} strokeWidth="2" />
      <path d="M288 130l8 8 16-16" stroke={ACCENT} strokeWidth="2" />
      <Box x={460} y={30} w={84} h={40} />
      <Box x={460} y={110} w={84} h={40} on />
      <Box x={460} y={190} w={84} h={40} />
      <Bar x={480} y={47} w={44} />
      <Bar x={480} y={127} w={44} on />
      <Bar x={480} y={207} w={44} />
    </>
  ),
  // A week of times, and the path of the chosen one.
  appointments: (
    <>
      {[0, 1, 2, 3, 4].flatMap((day) =>
        [0, 1, 2, 3].map((slot) => (
          <Box
            key={`${day}-${slot}`}
            x={50 + day * 52}
            y={40 + slot * 46}
            w={44}
            h={38}
            on={day === 4 && slot === 1}
          />
        )),
      )}
      <Stroke d="M302 105H350V70H400" delay={0.1} accent />
      <Stroke d="M420 90V190" delay={0.6} accent />
      <circle cx="420" cy="70" r="14" fill={ACCENT} />
      <circle cx="420" cy="130" r="14" fill={PANEL} stroke={ACCENT} strokeWidth="2" />
      <circle cx="420" cy="190" r="14" fill={PANEL} stroke={ACCENT} strokeWidth="2" />
      <Bar x={450} y={67} w={84} />
      <Bar x={450} y={127} w={64} />
      <Bar x={450} y={187} w={74} />
    </>
  ),
  // Settings on the side, a list with switches.
  backOffice: (
    <>
      <Box x={60} y={30} w={480} h={200} />
      <Stroke d="M180 30V230" />
      {[0, 1, 2, 3].map((row) => (
        <Bar key={row} x={82} y={60 + row * 30} w={row === 1 ? 74 : 56} on={row === 1} />
      ))}
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <Bar x={206} y={62 + row * 46} w={110 - row * 14} />
          <Bar x={350} y={62 + row * 46} w={60} />
          <rect
            x="474"
            y={54 + row * 46}
            width="40"
            height="22"
            rx="11"
            fill={row === 2 ? PANEL : ACCENT}
            stroke={row === 2 ? LINE : ACCENT}
          />
          <circle
            cx={row === 2 ? 485 : 503}
            cy={65 + row * 46}
            r="7"
            fill={row === 2 ? LINE : PANEL}
          />
        </g>
      ))}
    </>
  ),
  // Volume as columns, revenue as a line.
  reports: (
    <>
      <Stroke d="M60 220H540" />
      {[52, 78, 66, 104, 92, 128, 118, 150].map((height, index) => (
        <m.rect
          key={index}
          x={78 + index * 57}
          y={220 - height}
          width="30"
          height={height}
          rx="4"
          fill="rgb(168 239 225 / 0.18)"
          style={{ originY: 1 }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      <Stroke d="M93 150L150 122L207 134L264 92L321 104L378 66L435 74L492 38" delay={0.3} accent />
      <circle cx="492" cy="38" r="6" fill={ACCENT} />
    </>
  ),
  // Reminders along a timeline, the last one at the start of the appointment.
  notifications: (
    <>
      <Stroke d="M60 190H540" />
      <Stroke d="M130 190V136" delay={0.2} accent />
      <Stroke d="M290 190V96" delay={0.4} accent />
      <Stroke d="M460 190V136" delay={0.6} accent />
      <Box x={70} y={86} w={120} h={50} />
      <Box x={230} y={46} w={120} h={50} />
      <Box x={400} y={86} w={120} h={50} on />
      {[
        [70, 86],
        [230, 46],
        [400, 86],
      ].map(([x = 0, y = 0]) => (
        <g key={x}>
          <circle cx={x + 20} cy={y + 25} r="6" fill={ACCENT} />
          <Bar x={x + 38} y={y + 16} w={62} />
          <Bar x={x + 38} y={y + 29} w={42} />
        </g>
      ))}
      <circle cx="130" cy="190" r="6" fill={ACCENT} />
      <circle cx="290" cy="190" r="6" fill={ACCENT} />
      <circle cx="460" cy="190" r="10" fill={PANEL} stroke={ACCENT} strokeWidth="2" />
    </>
  ),
  // A signed page and the code that proves it.
  documents: (
    <>
      <Box x={90} y={20} w={170} h={220} />
      <Bar x={114} y={48} w={76} />
      <Bar x={114} y={70} w={122} />
      <Bar x={114} y={88} w={122} />
      <Bar x={114} y={106} w={96} />
      <Stroke
        d="M116 190C130 150 142 160 138 184C136 204 156 176 164 172C172 170 164 192 176 186C190 176 196 184 216 180"
        delay={0.2}
        accent
      />
      <Stroke d="M114 206H236" />
      <Stroke d="M260 130H350" delay={0.6} accent />
      <Box x={350} y={60} w={140} h={140} on />
      {['1110111', '1010101', '1110011', '0001100', '1011010', '0110111', '1101001'].flatMap(
        (row, y) =>
          [...row].map(
            (cell, x) =>
              cell === '1' && (
                <rect
                  key={`${x}-${y}`}
                  x={371 + x * 14}
                  y={81 + y * 14}
                  width="13"
                  height="13"
                  fill={ACCENT}
                />
              ),
          ),
      )}
    </>
  ),
};

/** Decorative: the text beside it says the same. */
export function DeliveryDrawing({ id }: { id: DeliveryId }) {
  return (
    <svg
      viewBox="0 0 600 260"
      fill="none"
      aria-hidden="true"
      className="w-full p-2 md:p-6"
      data-drawing={id}
    >
      {drawings[id]}
    </svg>
  );
}
