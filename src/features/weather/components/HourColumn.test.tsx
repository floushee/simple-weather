import { render, screen } from '@testing-library/react-native';

import type { HourWeather } from '../model/weather';
import { HourColumn } from './HourColumn';

const hour: HourWeather = {
  time: '2026-12-14T17:00',
  temperatureC: 4.2,
  condition: 'rain',
  isDay: false,
  rainMm: 1.2,
  rainChancePercent: 80,
  sunshineSeconds: 0,
  uvIndex: 0,
};

describe('HourColumn', () => {
  it('shows the hour and its values', async () => {
    await render(<HourColumn hour={hour} isNow={false} />);

    expect(screen.getByText('17:00')).toBeOnTheScreen();
    expect(screen.getByText('4°')).toBeOnTheScreen();
    expect(screen.getByText('80 %')).toBeOnTheScreen();
    expect(screen.getByText('1,2')).toBeOnTheScreen();
  });

  it('labels the current hour "Jetzt"', async () => {
    await render(<HourColumn hour={hour} isNow />);

    expect(screen.getByText('Jetzt')).toBeOnTheScreen();
  });

  it('describes the hour for screen readers', async () => {
    await render(<HourColumn hour={hour} isNow={false} />);

    expect(
      screen.getByLabelText('17:00: 4°, Regen. Regen 80 %, 1,2 l/m². UV 0,0. Sonne 0 Minuten.'),
    ).toBeOnTheScreen();
  });
});
