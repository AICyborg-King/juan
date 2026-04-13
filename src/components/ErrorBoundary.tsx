import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let errorMessage = this.state.error?.message || 'An unexpected error occurred';
      let isFirestoreError = false;

      try {
        const parsed = JSON.parse(errorMessage);
        if (parsed.error && parsed.operationType) {
          isFirestoreError = true;
          errorMessage = `Database Error (${parsed.operationType} on ${parsed.path}): ${parsed.error}`;
        }
      } catch (e) {
        // Not a JSON string, ignore
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl border border-red-100">
            <h2 className="mb-4 text-xl font-semibold text-red-600">Something went wrong</h2>
            <div className="mb-6 rounded bg-red-50 p-4 text-sm text-red-800 break-words">
              {errorMessage}
            </div>
            {isFirestoreError && (
              <p className="mb-4 text-sm text-zinc-600">
                This appears to be a database permission issue. If you haven't set up Firebase yet, please check your configuration.
              </p>
            )}
            <button
              className="w-full rounded bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
              onClick={() => window.location.reload()}
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
