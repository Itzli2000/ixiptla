import React, { Component, type ReactNode } from 'react';
import type { ErrorBoundaryStrings } from '../../three/viewerStrings';

interface ErrorBoundaryProps {
  children: ReactNode;
  strings: ErrorBoundaryStrings;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { strings } = this.props;

      return (
        <div role="alert" className="max-w-md border border-v-line bg-v-surface p-6 text-center font-text text-v-text">
          <h3 className="text-v-22">{strings.title}</h3>
          <p className="mt-2 text-v-15 text-v-muted">{strings.description}</p>
          <button
            type="button"
            className="v-button mt-5"
            onClick={() => this.setState({ hasError: false })}
          >
            {strings.retry}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
