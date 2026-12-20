export interface PoloOpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

interface TimeRange {
  startMinutes: number;
  endMinutes: number;
  label: string;
}

const WEEKDAY_RANGES: TimeRange[] = [
  { startMinutes: 9 * 60, endMinutes: 12 * 60, label: '09h' },
  { startMinutes: 14 * 60, endMinutes: 19 * 60 + 24, label: '14h' },
];

const SATURDAY_RANGES: TimeRange[] = [
  { startMinutes: 9 * 60, endMinutes: 12 * 60, label: '09h' },
  { startMinutes: 13 * 60, endMinutes: 18 * 60 + 24, label: '13h' },
];

function getBrasiliaDateParts(now: Date): { weekday: number; minutes: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    weekday: weekdayMap[weekdayStr] ?? 1,
    minutes: (hour === 24 ? 0 : hour) * 60 + minute,
  };
}

function formatEnd(endMinutes: number): string {
  const h = Math.floor(endMinutes / 60);
  const m = endMinutes % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
}

export function getPoloOpenStatus(now: Date = new Date()): PoloOpenStatus {
  const { weekday, minutes } = getBrasiliaDateParts(now);

  if (weekday === 0) {
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: 'Domingo fechado • Abre segunda às 09h (Brasília)',
    };
  }

  const ranges = weekday === 6 ? SATURDAY_RANGES : WEEKDAY_RANGES;
  const activeRange = ranges.find(
    (range) => minutes >= range.startMinutes && minutes < range.endMinutes
  );

  if (activeRange) {
    return {
      isOpen: true,
      label: 'Aberto agora',
      detail: `Atendimento até ${formatEnd(activeRange.endMinutes)} (Brasília)`,
    };
  }

  const nextToday = ranges.find((range) => minutes < range.startMinutes);
  if (nextToday) {
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: `Abre hoje às ${nextToday.label} (Brasília)`,
    };
  }

  if (weekday === 6) {
    return {
      isOpen: false,
      label: 'Fechado agora',
      detail: 'Abre segunda às 09h (Brasília)',
    };
  }

  return {
    isOpen: false,
    label: 'Fechado agora',
    detail:
      weekday === 5
        ? 'Abre sábado às 09h (Brasília)'
        : 'Abre amanhã às 09h (Brasília)',
  };
}
