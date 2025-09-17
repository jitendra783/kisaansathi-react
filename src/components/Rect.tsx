import React from 'react';
import './Rect.css';

interface RectProps {
  width?: string;
  height?: string;
  color?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export default function Rect({ width = '200px', height = '120px', color = 'lightgreen', onClick, children }: RectProps) {
  return (
    <div className="rect" style={{ width, height, backgroundColor: color }} onClick={onClick}>
      {children}
    </div>
  );
}