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
  modelError: ModelErrorStrings;
  errorBoundary: ErrorBoundaryStrings;
}

const ARIA_LABELS: Record<Language, string> = {
  es: 'Modelo 3D interactivo. Arrastra para rotar y usa la rueda para hacer zoom. Con el visor enfocado, presiona espacio para auto-rotación o R para resetear la cámara.',
  en: 'Interactive 3D model. Drag to rotate and use the wheel to zoom. With the viewer focused, press space for auto-rotation or R to reset the camera.',
};

/**
 * Builds the viewer strings from the server-side translation function. Call it only from Astro frontmatter.
 */
export function getViewerStrings(t: TranslationFunction, lang: Language): ViewerStrings {
  const failedToLoad = t('errors.model.failedToLoad');
  return {
    ariaLabel: ARIA_LABELS[lang],
    modelError: {
      title: t('errors.model.title'),
      retry: t('errors.general.retry'),
      retryLoad: t('errors.model.retryLoad'),
      reload: t('errors.general.reload'),
      messages: {
        failedToLoad,
        webglError: failedToLoad,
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
