import { cn } from '@/lib/utils/cn';

/**
 * Hand-lettered Bright Chalk wordmark for the board's hero and expanded rail.
 */
export function ChalkWordmark({
  variant,
  testId,
  label = 'Eureka',
  className,
}: {
  readonly variant: 'hero' | 'rail';
  readonly testId?: string;
  readonly label?: string;
  readonly className?: string;
}) {
  if (variant === 'rail') {
    return (
      <span
        data-testid={testId}
        aria-hidden="true"
        className={cn('ws-chalk-rail-brand', className)}
      >
        <span className="ws-chalk-rail-text">{label}</span>
      </span>
    );
  }

  return (
    <div
      data-testid={testId}
      aria-label={label}
      role="img"
      className={cn('ws-chalk-hero-brand', className)}
    >
      <span className="ws-chalk-hero-text" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}

/**
 * The walnut-wood chalk tray resting along the bottom moulding of the board.
 */
export function ChalkboardLedge() {
  return (
    <div className="ws-wood-ledge" aria-hidden="true">
      <div className="ws-wood-ledge-groove">
        <span className="ws-chalk-piece ws-chalk-piece-white" />
        <span className="ws-chalk-piece ws-chalk-piece-ochre" />
        <span className="ws-chalk-duster" />
      </div>
    </div>
  );
}
