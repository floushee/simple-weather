import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { SMALL_CLOUD, SMALL_MOON } from './iconPaths';

export function PartlyCloudyNightIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={SMALL_MOON} stroke={colors.cloud} />
      <Path d={SMALL_CLOUD} stroke={colors.cloud} />
    </IconSvg>
  );
}
