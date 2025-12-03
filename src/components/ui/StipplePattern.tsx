import React from 'react';

interface StipplePatternProps {
  density?: 'low' | 'medium' | 'high';
  color?: string;
  id: string;
  dotRadius?: number;
}

export const StipplePattern: React.FC<StipplePatternProps> = ({
  density = 'medium',
  color = '#2B6CB0',
  id,
  dotRadius = 0.8
}) => {
  // Define spacing based on density
  const spacing = {
    low: 12,
    medium: 8,
    high: 4
  }[density];

  return (
    <svg width="0" height="0">
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width={spacing}
          height={spacing}
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx={spacing / 2}
            cy={spacing / 2}
            r={dotRadius}
            fill={color}
          />
        </pattern>
      </defs>
    </svg>
  );
};

interface StippleBackgroundProps {
  density?: 'low' | 'medium' | 'high';
  color?: string;
  opacity?: number;
  className?: string;
}

export const StippleBackground: React.FC<StippleBackgroundProps> = ({
  density = 'medium',
  color = '#2B6CB0',
  opacity = 1,
  className = ''
}) => {
  const patternId = `stipple-${density}-${Date.now()}`;

  return (
    <>
      <StipplePattern density={density} color={color} id={patternId} />
      <div
        className={`absolute inset-0 ${className}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
              <defs>
                <pattern id="dots" x="0" y="0" width="${
                  density === 'low' ? 12 : density === 'medium' ? 8 : 4
                }" height="${
                  density === 'low' ? 12 : density === 'medium' ? 8 : 4
                }" patternUnits="userSpaceOnUse">
                  <circle cx="${
                    (density === 'low' ? 12 : density === 'medium' ? 8 : 4) / 2
                  }" cy="${
                    (density === 'low' ? 12 : density === 'medium' ? 8 : 4) / 2
                  }" r="0.8" fill="${color}" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dots)" opacity="${opacity}" />
            </svg>`
          )}")`,
          pointerEvents: 'none'
        }}
      />
    </>
  );
};