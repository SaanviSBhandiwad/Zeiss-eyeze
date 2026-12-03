// Safety net: if a screen crashes while rendering, don't leave a blank page.
// First crash: run onReset (e.g. clear saved progress) and try again once.
// If it still crashes: show a short message with a "Start again" button.
import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false, attempt: 0 };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('[Eyeze] screen crashed:', error, info?.componentStack);
    if (this.state.attempt === 0) {
      try { this.props.onReset?.(); } catch { /* ignore */ }
      this.setState({ failed: false, attempt: 1 }); // re-render once with clean state
    }
  }

  render() {
    if (!this.state.failed) return <div key={this.state.attempt} style={{ display: 'contents' }}>{this.props.children}</div>;
    return (
      <main className="main" id="main">
        <div className="wrap n"><div className="card center" style={{ padding: '40px 24px' }}>
          <h1 className="h2">Something went wrong</h1>
          <p className="muted" style={{ margin: '10px 0 20px' }}>Please start again. Reports you already sent are safe.</p>
          <button className="btn p big" onClick={() => { try { this.props.onReset?.(); } catch { /* ignore */ } window.location.assign(this.props.home || '/'); }}>Start again</button>
        </div></div>
      </main>
    );
  }
}
