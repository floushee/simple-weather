import { useCallback, useEffect, useReducer } from 'react';
import { AppState } from 'react-native';

import {
  areServicesEnabled,
  getPermission,
  locateDevice,
  openAppSettings,
  requestPermission,
} from '../service/locationService';
import { locationReducer } from '../state/locationReducer';
import {
  initialLocationState,
  type LocationAction,
  type LocationState,
} from '../state/locationState';

export type UseLocationResult = {
  state: LocationState;
  retry: () => void;
};

export function useLocation(): UseLocationResult {
  const [state, dispatch] = useReducer(locationReducer, initialLocationState);

  const check = useCallback(async (mayAsk: boolean) => {
    dispatch({ type: 'checkStarted' });
    dispatch(await determineLocation(mayAsk));
  }, []);

  useEffect(() => {
    void check(true);
  }, [check]);

  // The user may fix the problem in the system settings; check again (without a dialog) on return.
  const hasProblem = state.status !== 'ready' && state.status !== 'checking';
  useEffect(() => {
    if (!hasProblem) return;
    const subscription = AppState.addEventListener('change', (appState) => {
      if (appState === 'active') void check(false);
    });
    return () => subscription.remove();
  }, [hasProblem, check]);

  const retry = useCallback(() => {
    // Android no longer shows the dialog after "don't ask again", so only the settings can help.
    if (state.status === 'denied' && !state.canAskAgain) {
      void openAppSettings();
      return;
    }
    void check(true);
  }, [state, check]);

  return { state, retry };
}

async function determineLocation(mayAsk: boolean): Promise<LocationAction> {
  const permission = mayAsk ? await requestPermission() : await getPermission();
  if (!permission.isGranted) {
    return { type: 'permissionDenied', canAskAgain: permission.canAskAgain };
  }
  if (!(await areServicesEnabled())) return { type: 'servicesDisabled' };

  try {
    return { type: 'located', place: await locateDevice() };
  } catch {
    return { type: 'locateFailed' };
  }
}
