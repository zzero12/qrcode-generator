import type { DotType, CornerSquareType, CornerDotType, ErrorCorrectionLevel } from 'qr-code-styling';

export interface QrStyle {
  size: number;
  margin: number;
  fgColor: string;
  bgColor: string;
  transparentBg: boolean;
  dotType: DotType;
  cornerSquareType: CornerSquareType;
  cornerDotType: CornerDotType;
  errorCorrection: ErrorCorrectionLevel;
}

export const DEFAULT_STYLE: QrStyle = {
  size: 512,
  margin: 16,
  fgColor: '#111827',
  bgColor: '#ffffff',
  transparentBg: false,
  dotType: 'square',
  cornerSquareType: 'square',
  cornerDotType: 'square',
  errorCorrection: 'M',
};

export const DOT_TYPES: { value: DotType; label: string }[] = [
  { value: 'square', label: 'Quadrado' },
  { value: 'dots', label: 'Pontos' },
  { value: 'rounded', label: 'Arredondado' },
  { value: 'extra-rounded', label: 'Bem arredondado' },
  { value: 'classy', label: 'Clássico' },
  { value: 'classy-rounded', label: 'Clássico arredondado' },
];

export const CORNER_SQUARE_TYPES: { value: CornerSquareType; label: string }[] = [
  { value: 'square', label: 'Quadrado' },
  { value: 'extra-rounded', label: 'Arredondado' },
  { value: 'dot', label: 'Círculo' },
];

export const CORNER_DOT_TYPES: { value: CornerDotType; label: string }[] = [
  { value: 'square', label: 'Quadrado' },
  { value: 'dot', label: 'Círculo' },
];

export const EC_LEVELS: { value: ErrorCorrectionLevel; label: string }[] = [
  { value: 'L', label: 'Baixa (7%)' },
  { value: 'M', label: 'Média (15%)' },
  { value: 'Q', label: 'Alta (25%)' },
  { value: 'H', label: 'Máxima (30%) — use com logo' },
];
