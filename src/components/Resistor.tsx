import React from 'react';
import { ResistorElement } from '../types/Elements';

type ResistorProps = {
  element: ResistorElement;
  onContextMenu?: (e: React.MouseEvent) => void;
  selected?: boolean;
};

const Resistor: React.FC<ResistorProps> = ({ element, onContextMenu, selected }) => {
  const isHor = element.orientation === 'horizontal';
  const xEnd = isHor ? element.x + element.length : element.x;
  const yEnd = isHor ? element.y : element.y + element.length;
  return (
    <g onContextMenu={onContextMenu} style={{ cursor: 'pointer' }}>
      {/* Виводи */}
      <line
        x1={element.x}
        y1={element.y}
        x2={xEnd}
        y2={yEnd}
        stroke="black"
        strokeWidth={4}
      />
      {/* Корпус резистора */}
      <rect
        x={isHor ? element.x + element.length / 3 : element.x - 6}
        y={isHor ? element.y - 8 : element.y + element.length / 3}
        width={isHor ? element.length / 3 : 12}
        height={isHor ? 16 : element.length / 3}
        fill={selected ? "#ffbc00" : "#eee"}
        stroke="#444"
        strokeWidth={2}
      />
      {/* Кінцеві точки */}
      <circle cx={element.x} cy={element.y} r={6} fill="#333" />
      <circle cx={xEnd} cy={yEnd} r={6} fill="#333" />
    </g>
  );
};

export default Resistor;