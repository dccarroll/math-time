interface Props {
  index: number;     // 0-11 (table number - 1)
  color: string;
  completed: boolean;
  animate?: boolean;
}

export function RainbowStripe({ index, color, completed, animate = false }: Props) {
  const baseRadius = 60 + index * 16;
  const strokeWidth = 12;

  // Arc from left to right, centered in the SVG
  const cx = 200;
  const cy = 180;
  const startX = cx - baseRadius;
  const endX = cx + baseRadius;

  const pathD = `M ${startX} ${cy} A ${baseRadius} ${baseRadius} 0 0 1 ${endX} ${cy}`;
  const pathLength = Math.PI * baseRadius;

  return (
    <path
      d={pathD}
      fill="none"
      stroke={completed ? color : 'rgba(200,200,200,0.2)'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      style={
        completed && animate
          ? {
              strokeDasharray: pathLength,
              strokeDashoffset: pathLength,
              animation: `drawStroke 1s ease-out forwards`,
            }
          : completed
            ? { strokeDasharray: 'none' }
            : {}
      }
    />
  );
}
