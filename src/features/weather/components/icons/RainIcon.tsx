import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { CLOUD_RAISED } from './iconPaths';

export function RainIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={CLOUD_RAISED} stroke={colors.cloud} />
      <Path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke={colors.rain} />
    </IconSvg>
  );
}
