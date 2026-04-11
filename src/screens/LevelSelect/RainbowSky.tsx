import { RainbowStripe } from '../../components/RainbowStripe';
import { RAINBOW_COLORS } from '../../constants/rainbow';
import { TABLE_NUMBERS } from '../../constants/tables';
import type { TableProgress } from '../../types/game';

interface Props {
  tables: Record<number, TableProgress>;
}

export function RainbowSky({ tables }: Props) {
  return (
    <svg viewBox="0 0 400 190" width="100%" style={{ maxWidth: 400, maxHeight: 180, overflow: 'visible' }}>
      <style>{`
        @keyframes drawStroke {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
      {TABLE_NUMBERS.map((num) => (
        <RainbowStripe
          key={num}
          index={num - 1}
          color={RAINBOW_COLORS[num]}
          completed={tables[num]?.completed ?? false}
          animate={tables[num]?.completed ?? false}
        />
      ))}
    </svg>
  );
}
