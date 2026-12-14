import { Circle, Path } from 'react-native-svg';

import { colors } from '@/shared';

import { type IconProps, IconSvg } from './IconSvg';
import { CLOUD_RAISED } from './iconPaths';

export function SnowIcon({ size }: IconProps) {
  return (
    <IconSvg size={size}>
      <Path d={CLOUD_RAISED} stroke={colors.cloud} />
      <Circle cx={8} cy={18} r={0.8} fill={colors.cloud} />
      <Circle cx={12} cy={20} r={0.8} fill={colors.cloud} />
      <Circle cx={16} cy={18} r={0.8} fill={colors.cloud} />
    </IconSvg>
  );
}
