export type Orientation = 'horizontal' | 'vertical';

export type WireElement = {
  id: string;
  type: 'wire';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  orientation: Orientation;
};

export type ResistorElement = {
  id: string;
  type: 'resistor';
  x: number;
  y: number;
  length: number;
  orientation: Orientation;
};

export type TransistorElement = {
  id: string;
  type: 'transistor';
  x: number;
  y: number;
  orientation: Orientation;
};

export type PowerSourceElement = {
  id: string;
  type: 'powerSource';
  x: number;
  y: number;
  voltage: number;
  orientation: Orientation;
};

export type ElementType = WireElement | ResistorElement | TransistorElement | PowerSourceElement;