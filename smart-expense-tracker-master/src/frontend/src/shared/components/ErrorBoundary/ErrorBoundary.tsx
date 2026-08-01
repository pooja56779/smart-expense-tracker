import React from 'react';

type State = {
  hasError: boolean;
  error?: Error | null;
};

class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, State> {
  constructor(props: React.PropsWithChildren<{}>) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // You can log error to a service here
    // console.error('Uncaught error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children as React.ReactElement;
    }

    return (
      <div style={{ padding: 24, fontFamily: 'Inter, system-ui, sans-serif', color: 'var(--text)' }}>
        <h2 style={{ color: 'var(--accent)' }}>Something went wrong</h2>
        <pre
          style={{
            whiteSpace: 'pre-wrap',
            background: 'var(--surface-solid)',
            color: 'var(--text)',
            padding: 12,
            borderRadius: 12,
            border: '1px solid var(--border)',
          }}
        >
          {this.state.error?.message}
        </pre>
        <div style={{ marginTop: 12 }}>
          <button onClick={this.handleReload} style={{ padding: '8px 12px', borderRadius: 8 }}>
            Reload
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
