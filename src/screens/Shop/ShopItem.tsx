import type { ShopItem as ShopItemType } from '../../types/game';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  item: ShopItemType;
  owned: boolean;
  active?: boolean;
  canAfford: boolean;
  canRefund?: boolean;
  onBuy: () => void;
  onSelect?: () => void;
  onRefund?: () => void;
}

export function ShopItemCard({ item, owned, active = false, canAfford, canRefund = false, onBuy, onSelect, onRefund }: Props) {
  const handleClick = () => {
    soundEngine.play('tap');
    if (owned && onSelect) {
      onSelect();
    } else if (!owned && canAfford) {
      soundEngine.play('coin');
      onBuy();
    }
  };

  const handleRefund = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.play('coin');
    onRefund?.();
  };

  return (
    <button
      onClick={handleClick}
      disabled={!owned && !canAfford}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        padding: 12,
        borderRadius: 14,
        border: active ? '2px solid var(--btn-primary)' : '2px solid transparent',
        background: 'var(--surface)',
        opacity: !owned && !canAfford ? 0.5 : 1,
        cursor: owned || canAfford ? 'pointer' : 'not-allowed',
        touchAction: 'manipulation',
        color: 'var(--text-primary)',
        transition: 'transform 0.1s',
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
        position: 'relative',
      }}
    >
      {item.emoji && <span style={{ fontSize: '1.8rem' }}>{item.emoji}</span>}
      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.name}</span>
      {owned ? (
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {active ? '✓ Active' : 'Owned'}
        </span>
      ) : (
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--coin-color)', display: 'flex', alignItems: 'center', gap: 2 }}>
          {item.cost} &#x1FA99;
        </span>
      )}
      {owned && canRefund && (
        <span
          onClick={handleRefund}
          style={{
            fontSize: '0.7rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            marginTop: 2,
            padding: '2px 8px',
            borderRadius: 8,
            border: '1px solid var(--text-secondary)',
            cursor: 'pointer',
            opacity: 0.7,
          }}
        >
          Refund {item.cost} &#x1FA99;
        </span>
      )}
    </button>
  );
}
