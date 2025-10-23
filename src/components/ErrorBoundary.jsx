import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

/**
 * Error Boundary component to catch and handle React errors gracefully
 *
 * Prevents the entire app from crashing when a component throws an error.
 * Instead, shows a friendly error message with recovery options.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render shows the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details for debugging
    console.error('Error Boundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
          <Card className="max-w-2xl w-full">
            <CardContent className="p-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-red-600 mb-4">
                  Oops! Something went wrong
                </h1>
                <p className="text-gray-700 mb-6">
                  The application encountered an unexpected error. This has been logged
                  for our team to investigate.
                </p>

                {process.env.NODE_ENV === 'development' && this.state.error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
                    <h2 className="font-bold text-red-800 mb-2">Error Details:</h2>
                    <pre className="text-xs text-red-700 whitespace-pre-wrap overflow-auto max-h-40">
                      {this.state.error.toString()}
                    </pre>
                    {this.state.errorInfo && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-sm text-red-700 font-semibold">
                          Component Stack
                        </summary>
                        <pre className="text-xs text-red-600 whitespace-pre-wrap mt-2 overflow-auto max-h-40">
                          {this.state.errorInfo.componentStack}
                        </pre>
                      </details>
                    )}
                  </div>
                )}

                <div className="flex gap-4 justify-center">
                  <Button
                    onClick={this.handleReset}
                    variant="outline"
                    className="px-6"
                  >
                    Try Again
                  </Button>
                  <Button
                    onClick={this.handleReload}
                    className="px-6 bg-blue-600 hover:bg-blue-700"
                  >
                    Reload Page
                  </Button>
                </div>

                <p className="text-sm text-gray-500 mt-6">
                  If the problem persists, please contact support.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
