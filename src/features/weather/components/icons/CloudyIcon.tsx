import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { CLOUD } from './iconPaths';

export function CloudyIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={CLOUD} stroke={colors.cloud} />
    </IconSvg>
  );
}
