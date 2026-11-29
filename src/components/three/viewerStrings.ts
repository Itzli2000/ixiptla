import type { TranslationFunction } from '../../i18n/utils';
import type { Language, ModelErrorType } from '../../types';

/**
 * Texts shown by ModelError. Resolved on the server so the 3D island does not bundle the i18n dictionaries.
 */
export interface ModelErrorStrings {
  title: string;
  retry: string;
  retryLoad: string;
  reload: string;
  messages: Record<ModelErrorType, string>;
}

/**
 * Texts shown by the generic ErrorBoundary fallback.
 */
export interface ErrorBoundaryStrings {
  title: string;
  description: string;
  retry: string;
}

/**
 * Every text the 3D viewer island needs, passed as a prop from Astro.
 */
export interface ViewerStrings {
  ariaLabel: string;
  loading: string;
  resetView: string;
  autoRotate: string;
  hintPointer: string;
  hintTouch: string;
  modelError: ModelErrorStrings;
  errorBoundary: ErrorBoundaryStrings;
}

/**
 * Builds the viewer strings from the server-side translation function. Call it only from Astro frontmatter.
 * `lang` is accepted for older callers; every text now comes from the i18n JSON through `t`.
 */
export function getViewerStrings(t: TranslationFunction, _lang?: Language): ViewerStrings {
  const failedToLoad = t('errors.model.failedToLoad');
  return {
    ariaLabel: t('experience.viewer.ariaLabel'),
    loading: t('experience.viewer.loading'),
    resetView: t('experience.viewer.resetView'),
    autoRotate: t('experience.viewer.autoRotate'),
    hintPointer: t('experience.viewer.hintPointer'),
    hintTouch: t('experience.viewer.hintTouch'),
    modelError: {
      title: t('errors.model.title'),
      retry: t('errors.general.retry'),
      retryLoad: t('errors.model.retryLoad'),
      reload: t('errors.general.reload'),
      messages: {
        failedToLoad,
        webglError: t('errors.model.webglUnavailable'),
        noModelData: t('errors.model.noModelData'),
        initError: t('errors.canvas.initError'),
        loadError: t('errors.canvas.loadError'),
        interactiveError: t('errors.canvas.interactiveError'),
        animationError: t('errors.canvas.animationError'),
      },
    },
    errorBoundary: {
      title: t('errors.general.title'),
      description: t('errors.general.description'),
      retry: t('errors.general.retry'),
    },
  };
}
