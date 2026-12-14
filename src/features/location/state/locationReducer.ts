import type { LocationAction, LocationState } from './locationState';

// Each action fully determines the next state, so the previous state is not needed.
export function locationReducer(_state: LocationState, action: LocationAction): LocationState {
  switch (action.type) {
    case 'checkStarted':
      return { status: 'checking' };
    case 'permissionDenied':
      return { status: 'denied', canAskAgain: action.canAskAgain };
    case 'servicesDisabled':
      return { status: 'servicesOff' };
    case 'locateFailed':
      return { status: 'unavailable' };
    case 'located':
      return { status: 'ready', place: action.place };
  }
}
