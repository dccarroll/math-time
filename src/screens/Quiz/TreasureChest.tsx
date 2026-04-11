import { SPEED_THRESHOLDS } from '../../constants/coins';

interface Props {
  elapsedMs: number;
}

// Only show the finite tiers
const TIERS = SPEED_THRESHOLDS.filter(t => t.maxMs !== Infinity);

export function TreasureChest({ elapsedMs }: Props) {
  // Find current tier
  let currentTierIndex = TIERS.length;
  for (let i = 0; i < TIERS.length; i++) {
    if (elapsedMs <= TIERS[i].maxMs) {
      currentTierIndex = i;
      break;
    }
  }

  const currentCoins = currentTierIndex < TIERS.length
    ? TIERS[currentTierIndex].coins
    : SPEED_THRESHOLDS[SPEED_THRESHOLDS.length - 1].coins;

  // Chest is "glowing" when in a bonus tier, quiet when past all
  const isGlowing = currentTierIndex < TIERS.length;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        borderRadius: 12,
        background: isGlowing ? 'rgba(217, 119, 6, 0.1)' : 'transparent',
        transition: 'background 0.5s',
      }}
    >
      <span
        style={{
          fontSize: '1.4rem',
          transition: 'transform 0.3s',
          transform: isGlowing ? 'scale(1)' : 'scale(0.9)',
          filter: isGlowing ? 'none' : 'grayscale(0.5)',
        }}
      >
        {isGlowing ? '🎁' : '📦'}
      </span>
      <span
        style={{
          fontSize: '0.85rem',
          fontWeight: 700,
          color: 'var(--coin-color)',
          opacity: isGlowing ? 1 : 0.5,
          transition: 'opacity 0.3s',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        +{currentCoins} &#x1FA99;
      </span>
    </div>
  );
}
