"use client";

import { Component, type ReactNode } from "react";

interface WebGLBoundaryProps {
  fallbackTitle: string;
  fallbackBody: string;
  children: ReactNode;
}

interface WebGLBoundaryState {
  hasError: boolean;
}

export class WebGLBoundary extends Component<
  WebGLBoundaryProps,
  WebGLBoundaryState
> {
  public state: WebGLBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): WebGLBoundaryState {
    return { hasError: true };
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-outline-variant bg-surface-container p-6 text-center"
        >
          <p className="font-display text-2xl text-on-surface">
            {this.props.fallbackTitle}
          </p>
          <p className="mt-2 max-w-md text-sm text-on-surface-variant">
            {this.props.fallbackBody}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="m3-interactive mt-5 inline-flex min-h-[44px] items-center rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"
          >
            Muat Ulang Kanvas 3D
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
