import React from 'react';
import { Sprout, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('AgroLink UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-canvas text-ink flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-white border border-hairline rounded-2xl p-8 text-center space-y-5 shadow-editorial">
            <div className="w-11 h-11 mx-auto rounded-xl bg-botanical text-canvas flex items-center justify-center">
              <Sprout className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <p className="eyebrow-mono">Application Recovery</p>
              <h1 className="font-display text-2xl font-semibold text-botanical">
                Something went wrong on this screen.
              </h1>
              <p className="text-xs text-ink-muted leading-relaxed">
                {this.state.message}
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="agri-btn-primary text-xs px-4 py-2.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="agri-btn-secondary text-xs px-4 py-2.5"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
