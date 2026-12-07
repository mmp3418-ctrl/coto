import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * Catches runtime crashes and shows a branded recovery screen
 * instead of a blank / black page.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Storefront render error:', error, info.componentStack)
  }

  private handleReload = () => {
    this.setState({ hasError: false })
    window.location.assign('/')
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div
        dir="rtl"
        lang="ar"
        style={{
          minHeight: '100dvh',
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          background: '#0B0B0C',
          color: '#FAF8F5',
          fontFamily: 'Cairo, Tajawal, system-ui, sans-serif',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 440,
            border: '1px solid rgba(212,175,55,0.4)',
            borderRadius: 20,
            padding: '2.25rem 1.75rem',
            background: 'linear-gradient(160deg, rgba(212,175,55,0.08), transparent 45%), #141416',
            boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              margin: '0 auto 1.25rem',
              borderRadius: 14,
              border: '1px solid rgba(212,175,55,0.45)',
              display: 'grid',
              placeItems: 'center',
              color: '#D4AF37',
              fontSize: 22,
              fontWeight: 700,
            }}
            aria-hidden="true"
          >
            ✦
          </div>
          <h1
            style={{
              margin: '0 0 0.5rem',
              fontSize: '1.65rem',
              background: 'linear-gradient(135deg, #9E7B1E, #D4AF37 45%, #F3D06B)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            كوتونيكس
          </h1>
          <p style={{ margin: '0 0 0.35rem', color: '#A1A1AA', fontSize: 14 }}>
            حدث خطأ غير متوقع أثناء عرض الصفحة
          </p>
          <p style={{ margin: '0 0 1.75rem', color: '#71717A', fontSize: 13 }}>
            Something went wrong while rendering this page.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              appearance: 'none',
              border: 'none',
              cursor: 'pointer',
              borderRadius: 12,
              padding: '0.85rem 1.5rem',
              fontWeight: 700,
              fontSize: 14,
              color: '#0B0B0C',
              background: 'linear-gradient(90deg, #9E7B1E, #D4AF37, #F3D06B)',
              boxShadow: '0 12px 28px rgba(212,175,55,0.28)',
            }}
          >
            إعادة تحميل / Reload
          </button>
        </div>
      </div>
    )
  }
}
