import React from 'react';
import Wire from './components/Wire';
import Resistor from './components/Resistor';
import Transistor from './components/Transistor';
import PowerSource from './components/PowerSource';

function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
      <svg width={650} height={400} style={{ background: '#f3f3f3', border: '1px solid #ccc' }}>
        {/* Wire (горизонталь) */}
        <Wire element={{ id: 'w1', type: 'wire', x1: 50, y1: 60, x2: 250, y2: 60, orientation: 'horizontal' }} />
        {/* Wire (вертикаль) */}
        <Wire element={{ id: 'w2', type: 'wire', x1: 300, y1: 60, x2: 300, y2: 140, orientation: 'vertical' }} />
        {/* Resistor (горизонталь) */}
        <Resistor element={{ id: 'r1', type: 'resistor', x: 100, y: 200, length: 80, orientation: 'horizontal' }} />
        {/* Resistor (вертикаль) */}
        <Resistor element={{ id: 'r2', type: 'resistor', x: 350, y: 90, length: 60, orientation: 'vertical' }} />
        {/* Transistor */}
        <Transistor element={{ id: 't1', type: 'transistor', x: 450, y: 200, orientation: 'horizontal' }} />
        {/* PowerSource */}
        <PowerSource element={{ id: 'p1', type: 'powerSource', x: 550, y: 70, voltage: 12, orientation: 'vertical' }} />
      </svg>
    </div>
  );
}

export default App;
