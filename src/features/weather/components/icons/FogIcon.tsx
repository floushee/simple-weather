import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';

export function FogIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d="M4 8h16M3 12h18M5 16h14M8 20h8" stroke={colors.cloud} />
    </IconSvg>
  );
}
