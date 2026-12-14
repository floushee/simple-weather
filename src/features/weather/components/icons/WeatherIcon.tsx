import type { ComponentType } from 'react';

import type { WeatherCondition } from '../../model/weather';
import { ClearDayIcon } from './ClearDayIcon';
import { ClearNightIcon } from './ClearNightIcon';
import { CloudyIcon } from './CloudyIcon';
import { DrizzleIcon } from './DrizzleIcon';
import { FogIcon } from './FogIcon';
import type { IconProps } from './IconSvg';
import { PartlyCloudyDayIcon } from './PartlyCloudyDayIcon';
import { PartlyCloudyNightIcon } from './PartlyCloudyNightIcon';
import { RainIcon } from './RainIcon';
import { SnowIcon } from './SnowIcon';
import { ThunderstormIcon } from './ThunderstormIcon';

export type WeatherIconProps = IconProps & {
  condition: WeatherCondition;
  isDay: boolean;
};

export function WeatherIcon({ condition, isDay, size }: WeatherIconProps) {
  const Icon = iconFor(condition, isDay);
  return <Icon size={size} />;
}

function iconFor(condition: WeatherCondition, isDay: boolean): ComponentType<IconProps> {
  switch (condition) {
    case 'clear':
      return isDay ? ClearDayIcon : ClearNightIcon;
    case 'partlyCloudy':
      return isDay ? PartlyCloudyDayIcon : PartlyCloudyNightIcon;
    case 'cloudy':
      return CloudyIcon;
    case 'fog':
      return FogIcon;
    case 'drizzle':
      return DrizzleIcon;
    case 'rain':
      return RainIcon;
    case 'snow':
      return SnowIcon;
    case 'thunderstorm':
      return ThunderstormIcon;
  }
}
