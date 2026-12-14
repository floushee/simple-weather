import { render, screen } from '@testing-library/react-native';

import type { DayWeather } from '../model/weather';
import { DayRow } from './DayRow';

const tuesday: DayWeather = {
  date: '2026-12-15',
  minC: 0.7,
  maxC: 6,
  condition: 'rain',
  rainMm: 6.4,
  rainChancePercent: 90,
  sunshineSeconds: 1800,
  daylightSeconds: 30_720,
  uvIndexMax: 1.4,
};

function renderRow(isToday: boolean) {
  return render(<DayRow day={tuesday} isToday={isToday} scaleMinC={-3} scaleMaxC={8} />);
}

describe('DayRow', () => {
  it('shows the weekday, temperatures and details', async () => {
    await renderRow(false);

    expect(screen.getByText('Di')).toBeOnTheScreen();
    expect(screen.getByText('1°')).toBeOnTheScreen();
    expect(screen.getByText('6°')).toBeOnTheScreen();
    expect(screen.getByText('6,4 l/m²')).toBeOnTheScreen();
    expect(screen.getByText('0,5 h Sonne')).toBeOnTheScreen();
    expect(screen.getByText('UV 1,4')).toBeOnTheScreen();
  });

  it('calls the first day "Heute"', async () => {
    await renderRow(true);

    expect(screen.getByText('Heute')).toBeOnTheScreen();
  });

  it('describes the whole day for screen readers', async () => {
    await renderRow(false);

    expect(screen.getByLabelText(/^Di: 1° bis 6°, Regen\. Regen 90/)).toBeOnTheScreen();
  });
});
