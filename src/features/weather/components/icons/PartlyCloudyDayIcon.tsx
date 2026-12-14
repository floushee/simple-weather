import { Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { PEEKING_SUN, SMALL_CLOUD } from './iconPaths';

export function PartlyCloudyDayIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={PEEKING_SUN} stroke={colors.sun} />
      <Path d={SMALL_CLOUD} stroke={colors.cloud} />
    </IconSvg>
  );
}
