import React from 'react';
import { TransistorElement } from '../types/Elements';

type TransistorProps = {
  element: TransistorElement;
  onContextMenu?: (e: React.MouseEvent) => void;
  selected?: boolean;
};

const Transistor: React.FC<TransistorProps> = ({ element, onContextMenu, selected }) => {
  const { x, y } = element;
  return (
    <g onContextMenu={onContextMenu} style={{ cursor: 'pointer' }}>
      {/* Корпус */}
      <ellipse
        cx={x}
        cy={y}
        rx={16}
        ry={12}
        fill={selected ? "#32e59c" : "#ccc"}
        stroke="#222"
        strokeWidth={2}
      />
      {/* Точки виводів */}
      {/* База */}
      <circle cx={x - 20} cy={y} r={5} fill="#444" />
      {/* Колектор */}
      <circle cx={x + 20} cy={y - 8} r={5} fill="#444" />
      {/* Емітер */}
      <circle cx={x + 20} cy={y + 8} r={5} fill="#444" />
      {/* Лінії до виводів */}
      <line x1={x} y1={y} x2={x - 20} y2={y} stroke="black" strokeWidth={3} />
      <line x1={x} y1={y} x2={x + 20} y2={y - 8} stroke="black" strokeWidth={3} />
      <line x1={x} y1={y} x2={x + 20} y2={y + 8} stroke="black" strokeWidth={3} />
    </g>
  );
};

export default Transistor;