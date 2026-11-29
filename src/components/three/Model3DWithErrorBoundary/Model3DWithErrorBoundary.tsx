import React, { Component } from 'react';
import { Html } from '@react-three/drei';
import { Model3D, type Model3DProps } from '../Model3D/Model3D';
import ModelError from '../../common/ModelError/ModelError';
import type { ModelErrorStrings } from '../viewerStrings';

type Props = Model3DProps & {
  strings: ModelErrorStrings;
};

interface State {
  hasError: boolean;
  retryCount: number;
}

const MAX_AUTO_RETRIES = 2;

/**
 * Retries a failed model load twice on its own, then shows the error with a manual retry.
 * While a retry is pending the stage stays empty: the photo or the stage light is enough.
 */
export default class Model3DWithErrorBoundary extends Component<Props, State> {
  private retryTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, retryCount: 0 };
  }

  static getDerivedStateFromError(): Partial<State> {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Model3D Error:', error, errorInfo);

    if (this.state.retryCount < MAX_AUTO_RETRIES) {
      this.retryTimer = setTimeout(() => {
        this.setState((state) => ({ hasError: false, retryCount: state.retryCount + 1 }));
      }, 1000 + this.state.retryCount * 500);
    }
  }

  override componentWillUnmount() {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
    }
  }

  handleManualRetry = () => {
    this.setState({ hasError: false, retryCount: 0 });
  };

  override render() {
    const { strings, ...modelProps } = this.props;

    if (this.state.hasError) {
      if (this.state.retryCount < MAX_AUTO_RETRIES) return null;

      return (
        <Html center>
          <div role="alert">
            <ModelError
              onRetry={this.handleManualRetry}
              strings={strings}
              errorType="loadError"
              variant="compact"
            />
          </div>
        </Html>
      );
    }

    return <Model3D {...modelProps} />;
  }
}
