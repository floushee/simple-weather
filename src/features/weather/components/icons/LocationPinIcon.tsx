import { Circle, Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';

export function LocationPinIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" stroke={colors.accent} />
      <Circle cx={12} cy={10} r={2.5} stroke={colors.accent} />
    </IconSvg>
  );
}
