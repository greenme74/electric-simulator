import React from 'react';
import { PowerSourceElement } from '../types/Elements';

type PowerSourceProps = {
  element: PowerSourceElement;
  onContextMenu?: (e: React.MouseEvent) => void;
  selected?: boolean;
};

const PowerSource: React.FC<PowerSourceProps> = ({ element, onContextMenu, selected }) => {
  const { x, y } = element;
  return (
    <g onContextMenu={onContextMenu} style={{ cursor: 'pointer' }}>
      {/* Акумулятор */}
      <rect
        x={x - 10}
        y={y - 20}
        width={20}
        height={40}
        fill={selected ? "#e53935" : "#f5f5f5"}
        stroke="#222"
        strokeWidth={2}
      />
      {/* Текст "12V" */}
      <text x={x} y={y} textAnchor="middle" dy={5} fontWeight="bold" fill="#222">
        {element.voltage}V
      </text>
      {/* Клеми */}
      <circle cx={x - 10} cy={y} r={6} fill="#333" />
      <circle cx={x + 10} cy={y} r={6} fill="#333" />
    </g>
  );
};

export default PowerSource;