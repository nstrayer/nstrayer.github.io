import React from 'react';

interface ShapeProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  filled?: boolean;
  className?: string;
}

export const Triangle: React.FC<ShapeProps> = ({
  size = 100,
  color = '#2B6CB0',
  strokeWidth = 2,
  filled = false,
  className = ''
}) => {
  const height = (size * Math.sqrt(3)) / 2;

  return (
    <svg
      width={size}
      height={height}
      viewBox={`0 0 ${size} ${height}`}
      className={className}
    >
      <polygon
        points={`${size / 2},0 ${size},${height} 0,${height}`}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

export const Circle: React.FC<ShapeProps> = ({
  size = 100,
  color = '#2B6CB0',
  strokeWidth = 2,
  filled = false,
  className = ''
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={(size - strokeWidth) / 2}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

export const Square: React.FC<ShapeProps> = ({
  size = 100,
  color = '#2B6CB0',
  strokeWidth = 2,
  filled = false,
  className = ''
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
    >
      <rect
        x={strokeWidth / 2}
        y={strokeWidth / 2}
        width={size - strokeWidth}
        height={size - strokeWidth}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

export const Hexagon: React.FC<ShapeProps> = ({
  size = 100,
  color = '#2B6CB0',
  strokeWidth = 2,
  filled = false,
  className = ''
}) => {
  const width = size;
  const height = (size * Math.sqrt(3)) / 2;
  const points = [
    [width * 0.25, 0],
    [width * 0.75, 0],
    [width, height / 2],
    [width * 0.75, height],
    [width * 0.25, height],
    [0, height / 2]
  ];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
    >
      <polygon
        points={points.map(p => p.join(',')).join(' ')}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};