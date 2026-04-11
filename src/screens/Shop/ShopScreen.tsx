import { useState } from 'react';
import { useGameState } from '../../hooks/useGameState';
import { LIFE_ITEMS, PET_ITEMS, THEME_ITEMS } from '../../constants/shop';
import { CoinBadge } from '../../components/CoinBadge';
import { BackButton } from '../../components/BackButton';
import { ShopItemCard } from './ShopItem';
import { soundEngine } from '../../audio/SoundEngine';
import styles from './ShopScreen.module.css';

type Category = 'menu' | 'lives' | 'pets' | 'themes';

const CATEGORIES = [
  { id: 'lives' as const, icon: '❤️', name: 'Extra Lives', desc: 'Get more chances per round' },
  { id: 'pets' as const, icon: '🐾', name: 'Pets', desc: 'Companions that cheer you on' },
  { id: 'themes' as const, icon: '🎨', name: 'Themes', desc: 'Change the look of your game' },
];

export function ShopScreen() {
  const { state, dispatch } = useGameState();
  const [category, setCategory] = useState<Category>('menu');

  const goBack = () => {
    if (category === 'menu') {
      dispatch({ type: 'NAVIGATE', screen: 'levelSelect' });
    } else {
      setCategory('menu');
    }
  };

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <BackButton onClick={goBack} />
        <h1 className={styles.heading}>Shop</h1>
        <CoinBadge />
      </div>

      {category === 'menu' && (
        <div className={styles.categories}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={styles.categoryBtn}
              onClick={() => {
                soundEngine.play('tap');
                setCategory(cat.id);
              }}
            >
              <span className={styles.categoryIcon}>{cat.icon}</span>
              <div className={styles.categoryInfo}>
                <span className={styles.categoryName}>{cat.name}</span>
                <span className={styles.categoryDesc}>{cat.desc}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {category === 'lives' && (
        <>
          <div className={styles.sectionTitle}>
            <span>❤️</span> Extra Lives
          </div>
          <div className={styles.grid}>
            {LIFE_ITEMS.map((item) => (
              <ShopItemCard
                key={item.id}
                item={item}
                owned={false}
                canAfford={state.coins >= item.cost}
                onBuy={() => {
                  const amount = item.id === 'life-1' ? 1 : 3;
                  dispatch({ type: 'BUY_LIVES', amount, cost: item.cost });
                }}
              />
            ))}
          </div>
          {state.extraLives > 0 && (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
              You have {state.extraLives} extra {state.extraLives === 1 ? 'life' : 'lives'} banked!
            </div>
          )}
        </>
      )}

      {category === 'pets' && (
        <>
          <div className={styles.sectionTitle}>
            <span>🐾</span> Pets
          </div>
          <div className={styles.grid}>
            {PET_ITEMS.map((item) => {
              const owned = state.ownedPets.includes(item.id);
              return (
                <ShopItemCard
                  key={item.id}
                  item={item}
                  owned={owned}
                  active={state.activePet === item.id}
                  canAfford={state.coins >= item.cost}
                  canRefund={owned}
                  onBuy={() => dispatch({ type: 'BUY_PET', petId: item.id, cost: item.cost })}
                  onSelect={() => dispatch({ type: 'SET_ACTIVE_PET', petId: item.id })}
                  onRefund={() => dispatch({ type: 'REFUND_PET', petId: item.id, refund: item.cost })}
                />
              );
            })}
          </div>
        </>
      )}

      {category === 'themes' && (
        <>
          <div className={styles.sectionTitle}>
            <span>🎨</span> Themes
          </div>
          <div className={styles.grid}>
            {THEME_ITEMS.map((item) => {
              const themeId = item.id.replace('theme-', '');
              const owned = state.ownedThemes.includes(themeId);
              return (
                <ShopItemCard
                  key={item.id}
                  item={item}
                  owned={owned}
                  active={state.activeTheme === themeId}
                  canAfford={state.coins >= item.cost}
                  canRefund={owned && item.cost > 0}
                  onBuy={() => dispatch({ type: 'BUY_THEME', themeId, cost: item.cost })}
                  onSelect={() => dispatch({ type: 'SET_THEME', themeId })}
                  onRefund={() => dispatch({ type: 'REFUND_THEME', themeId, refund: item.cost })}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
