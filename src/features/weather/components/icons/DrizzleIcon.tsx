import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { CLOUD_RAISED } from './iconPaths';

export function DrizzleIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={CLOUD_RAISED} stroke={colors.cloud} />
      <Path d="M8 18v1M12 18v1M16 18v1M10 21v.5M14 21v.5" stroke={colors.rain} />
    </IconSvg>
  );
}
