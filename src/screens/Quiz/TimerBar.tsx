import { SPEED_THRESHOLDS } from '../../constants/coins';

interface Props {
  elapsedMs: number;
}

// Visual tiers matching the coin thresholds (excluding Infinity)
const TIERS = SPEED_THRESHOLDS.filter(t => t.maxMs !== Infinity);

export function TimerBar({ elapsedMs }: Props) {
  // Find current tier index (0 = fastest)
  let currentTier = TIERS.length; // past all tiers
  for (let i = 0; i < TIERS.length; i++) {
    if (elapsedMs <= TIERS[i].maxMs) {
      currentTier = i;
      break;
    }
  }

  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center', width: '100%' }}>
      {TIERS.map((tier, i) => {
        const isActive = i >= currentTier;
        const isCurrent = i === currentTier;

        // Animate the current tier's segment shrinking
        let segmentFill = 1;
        if (isCurrent) {
          const tierStart = i === 0 ? 0 : TIERS[i - 1].maxMs;
          const tierEnd = tier.maxMs;
          segmentFill = 1 - Math.min((elapsedMs - tierStart) / (tierEnd - tierStart), 1);
        } else if (!isActive) {
          segmentFill = 0;
        }

        return (
          <div
            key={tier.tier}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
            }}
          >
            {/* Coin label */}
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: isActive ? 'var(--coin-color)' : 'var(--text-secondary)',
                opacity: isActive ? 1 : 0.35,
                transition: 'opacity 0.3s',
              }}
            >
              +{tier.coins} &#x1FA99;
            </span>
            {/* Bar segment */}
            <div
              style={{
                width: '100%',
                height: 6,
                background: 'var(--surface)',
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${segmentFill * 100}%`,
                  height: '100%',
                  background: 'var(--coin-color)',
                  borderRadius: 3,
                  opacity: isActive ? 0.7 : 0.2,
                  transition: 'opacity 0.3s',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
