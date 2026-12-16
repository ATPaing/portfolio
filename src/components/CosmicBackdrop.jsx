import { METEORS, STARS } from '../data/portfolio';

export function CosmicBackdrop({ reducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden bg-navy"
      style={{ zIndex: 1 }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 70% 25%, rgba(141, 220, 255, 0.08) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 25% 78%, rgba(124, 227, 182, 0.04) 0%, transparent 65%)',
        }}
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        {STARS.map((star) => (
          <circle
            key={star.id}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill="#E0F4FF"
            className={reducedMotion ? undefined : 'animate-twinkle'}
            style={{
              '--twinkle-dur': star.dur,
              '--twinkle-delay': star.delay,
              '--star-min': star.minOp,
              '--star-max': star.maxOp,
              opacity: reducedMotion ? 0.55 : undefined,
            }}
          />
        ))}
      </svg>

      {!reducedMotion &&
        METEORS.map((meteor) => (
          <div
            key={meteor.id}
            className="absolute h-[2px] animate-shooting-star"
            style={{
              top: meteor.top,
              left: meteor.left,
              width: `${meteor.width}px`,
              '--meteor-dur': meteor.dur,
              '--meteor-delay': meteor.delay,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(141,220,255,0.68) 28%, transparent 100%)',
              borderRadius: '9999px',
              boxShadow: '0 0 10px rgba(141, 220, 255, 0.75)',
            }}
          />
        ))}
    </div>
  );
}
