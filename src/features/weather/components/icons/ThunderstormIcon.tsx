import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { CLOUD_RAISED } from './iconPaths';

export function ThunderstormIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={CLOUD_RAISED} stroke={colors.cloud} />
      <Path d="M13 14l-3 4h4l-3 4" stroke={colors.sun} />
    </IconSvg>
  );
}
