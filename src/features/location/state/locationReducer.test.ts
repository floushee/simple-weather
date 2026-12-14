import type { Place } from '../model/location';
import { locationReducer } from './locationReducer';
import { initialLocationState } from './locationState';

const graz: Place = { coords: { latitude: 47.07, longitude: 15.44 }, name: 'Graz' };

describe('locationReducer', () => {
  it('starts by checking', () => {
    expect(initialLocationState).toEqual({ status: 'checking' });
  });

  it('remembers whether the permission dialog can be shown again', () => {
    const state = locationReducer(initialLocationState, {
      type: 'permissionDenied',
      canAskAgain: false,
    });

    expect(state).toEqual({ status: 'denied', canAskAgain: false });
  });

  it('becomes ready with the located place', () => {
    const state = locationReducer(initialLocationState, { type: 'located', place: graz });

    expect(state).toEqual({ status: 'ready', place: graz });
  });

  it('maps disabled services and failures to their own states', () => {
    expect(locationReducer(initialLocationState, { type: 'servicesDisabled' })).toEqual({
      status: 'servicesOff',
    });
    expect(locationReducer(initialLocationState, { type: 'locateFailed' })).toEqual({
      status: 'unavailable',
    });
  });

  it('goes back to checking when a new check starts', () => {
    const ready = locationReducer(initialLocationState, { type: 'located', place: graz });

    expect(locationReducer(ready, { type: 'checkStarted' })).toEqual({ status: 'checking' });
  });
});
