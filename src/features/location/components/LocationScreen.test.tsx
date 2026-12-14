import { fireEvent, render, screen } from '@testing-library/react-native';

import { LocationScreen } from './LocationScreen';

describe('LocationScreen', () => {
  it('asks for the permission while Android can still show the dialog', async () => {
    const onRetry = jest.fn();
    await render(
      <LocationScreen problem={{ status: 'denied', canAskAgain: true }} onRetry={onRetry} />,
    );

    await fireEvent.press(screen.getByText('Standort erlauben'));

    expect(screen.getByText('Standort benötigt')).toBeOnTheScreen();
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('offers the settings once Android will not ask again', async () => {
    await render(
      <LocationScreen problem={{ status: 'denied', canAskAgain: false }} onRetry={jest.fn()} />,
    );

    expect(screen.getByText('Einstellungen öffnen')).toBeOnTheScreen();
  });

  it('explains disabled location services', async () => {
    await render(<LocationScreen problem={{ status: 'servicesOff' }} onRetry={jest.fn()} />);

    expect(screen.getByText(/Standortdienste sind ausgeschaltet/)).toBeOnTheScreen();
    expect(screen.getByText('Erneut versuchen')).toBeOnTheScreen();
  });
});
