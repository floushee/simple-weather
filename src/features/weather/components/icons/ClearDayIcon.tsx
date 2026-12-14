import { Circle, Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { SUN_RAYS } from './iconPaths';

export function ClearDayIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Circle cx={12} cy={12} r={4} stroke={colors.sun} />
      <Path d={SUN_RAYS} stroke={colors.sun} />
    </IconSvg>
  );
}
