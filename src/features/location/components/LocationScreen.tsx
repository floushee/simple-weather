import { t } from '@/i18n';
import { StatusMessage } from '@/shared';

import type { LocationProblem } from '../state/locationState';

export type LocationScreenProps = {
  problem: LocationProblem;
  onRetry: () => void;
};

/** Explains that the app needs the location and offers the matching way to fix it. */
export function LocationScreen({ problem, onRetry }: LocationScreenProps) {
  return (
    <StatusMessage
      title={t('location.requiredTitle')}
      message={messageFor(problem)}
      actionLabel={actionLabelFor(problem)}
      onAction={onRetry}
    />
  );
}

function messageFor(problem: LocationProblem): string {
  switch (problem.status) {
    case 'denied':
      return t('location.deniedMessage');
    case 'servicesOff':
      return t('location.servicesOffMessage');
    case 'unavailable':
      return t('location.unavailableMessage');
  }
}

function actionLabelFor(problem: LocationProblem): string {
  switch (problem.status) {
    case 'denied':
      return problem.canAskAgain ? t('location.allow') : t('location.openSettings');
    case 'servicesOff':
    case 'unavailable':
      return t('location.retry');
  }
}
