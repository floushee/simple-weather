import type { Place } from '../model/location';

export type LocationState =
  | { status: 'checking' }
  | { status: 'denied'; canAskAgain: boolean }
  | { status: 'servicesOff' }
  | { status: 'unavailable' }
  | { status: 'ready'; place: Place };

/** The states in which the app cannot show weather and explains why. */
export type LocationProblem = Extract<
  LocationState,
  { status: 'denied' | 'servicesOff' | 'unavailable' }
>;

export type LocationAction =
  | { type: 'checkStarted' }
  | { type: 'permissionDenied'; canAskAgain: boolean }
  | { type: 'servicesDisabled' }
  | { type: 'locateFailed' }
  | { type: 'located'; place: Place };

export const initialLocationState: LocationState = { status: 'checking' };
