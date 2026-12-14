import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { MOON } from './iconPaths';

export function ClearNightIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={MOON} stroke={colors.cloud} />
    </IconSvg>
  );
}
