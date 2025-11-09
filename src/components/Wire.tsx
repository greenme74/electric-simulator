import React from 'react';
import { WireElement } from '../types/Elements';

type WireProps = {
  element: WireElement;
  onContextMenu?: (e: React.MouseEvent) => void;
  selected?: boolean;
};

const Wire: React.FC<WireProps> = ({ element, onContextMenu, selected }) => {
  return (
    <g>
      {/* Лінія */}
      <line
        x1={element.x1}
        y1={element.y1}
        x2={element.x2}
        y2={element.y2}
        stroke={selected ? 'red' : 'black'}
        strokeWidth="4"
        onContextMenu={onContextMenu}
        style={{ cursor: 'pointer' }}
      />
      {/* Кінцеві точки */}
      <circle cx={element.x1} cy={element.y1} r={6} fill="#333" />
      <circle cx={element.x2} cy={element.y2} r={6} fill="#333" />
    </g>
  );
};

export default Wire;