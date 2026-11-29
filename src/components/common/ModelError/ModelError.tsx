import type { ModelErrorType } from '../../../types';
import type { ModelErrorStrings } from '../../three/viewerStrings';

interface ModelErrorProps {
  strings: ModelErrorStrings;
  onRetry?: () => void;
  message?: string;
  variant?: 'default' | 'compact';
  errorType?: ModelErrorType;
}

const SECONDARY_BUTTON =
  'inline-flex min-h-11 items-center justify-center border border-(--v-line-strong) bg-v-bg px-4 text-v-15 font-medium text-v-text transition-colors duration-150 hover:bg-v-surface';

/** Model or canvas failure, in the Vitrina palette (solid surfaces, so it reads on either theme). */
export default function ModelError({
  strings,
  message,
  onRetry,
  variant = 'default',
  errorType = 'loadError'
}: ModelErrorProps) {
  const displayMessage = message ?? strings.messages[errorType] ?? strings.messages.failedToLoad;

  if (variant === 'compact') {
    return (
      <div className="w-64 max-w-[80vw] border border-v-line bg-v-surface p-4 text-center font-text text-v-text">
        <p className="text-v-15 text-v-text">{displayMessage}</p>
        {onRetry && (
          <button type="button" className={`${SECONDARY_BUTTON} mt-3`} onClick={onRetry}>
            {strings.retry}
          </button>
        )}
      </div>
    );
  }

  return (
    <div role="alert" className="max-w-md border border-v-line bg-v-surface p-6 text-center font-text text-v-text">
      <h3 className="text-v-22">{strings.title}</h3>
      <p className="mt-2 text-v-15 text-v-muted">{displayMessage}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {onRetry && (
          <button type="button" className="v-button" onClick={onRetry}>
            {strings.retryLoad}
          </button>
        )}
        {/* Reloading does not bring WebGL back. */}
        {errorType !== 'webglError' && (
          <button type="button" className={SECONDARY_BUTTON} onClick={() => window.location.reload()}>
            {strings.reload}
          </button>
        )}
      </div>
    </div>
  );
}
