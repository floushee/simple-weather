import type { ReactNode } from 'react';
import { Svg } from 'react-native-svg';

export type IconProps = {
  size: number;
};

export type IconSvgProps = IconProps & {
  children: ReactNode;
};

/** The 24×24 line-icon canvas of all icons. Icons are decorative: rows carry the spoken text. */
export function IconSvg({ size, children }: IconSvgProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {children}
    </Svg>
  );
}
