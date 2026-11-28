import type { ModelErrorType } from '../../../types';
import type { ModelErrorStrings } from '../../three/viewerStrings';

interface ModelErrorProps {
  strings: ModelErrorStrings;
  onRetry?: () => void;
  message?: string;
  variant?: 'default' | 'compact';
  errorType?: ModelErrorType;
}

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
      <div className="flex items-center justify-center p-4 bg-base-300/30 rounded-lg">
        <div className="text-center">
          <div className="text-warning text-2xl mb-2" aria-hidden="true">⚠</div>
          <p className="text-sm text-base-content/70">{displayMessage}</p>
          {onRetry && (
            <button
              className="btn btn-xs btn-outline mt-2"
              onClick={onRetry}
            >
              {strings.retry}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[300px] p-8 bg-base-300/20 rounded-xl border border-base-300/50">
      <div className="text-warning text-5xl mb-4" aria-hidden="true">🔧</div>
      <h3 className="text-lg font-semibold mb-2">{strings.title}</h3>
      <p className="text-base-content/70 text-center mb-4 max-w-md">
        {displayMessage}
      </p>
      <div className="flex gap-2">
        {onRetry && (
          <button
            className="btn btn-primary btn-sm"
            onClick={onRetry}
          >
            {strings.retryLoad}
          </button>
        )}
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => window.location.reload()}
        >
          {strings.reload}
        </button>
      </div>
    </div>
  );
}
