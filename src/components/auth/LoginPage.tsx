import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  TrendingUp,
  Sun,
  Moon,
  ArrowLeft,
  Eye,
  EyeOff,
  Check,
  Lock,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const { theme, toggleTheme, setActiveTab, loginUser } = useTrading();
  const isLight = theme === 'light';

  // Mode: 'LOGIN' | 'REGISTER' | 'FORGOT'
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER' | 'FORGOT'>('LOGIN');

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Validation & Loading
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Theme Design Tokens (Exact palette specified by user)
  const T = {
    bgMain: isLight ? '#F6F8FA' : '#080B10',
    bgSurface: isLight ? '#EEF2F6' : '#0C1016',
    bgCard: isLight ? '#FFFFFF' : '#10151C',
    border: isLight ? '#E3E8EF' : '#202832',
    borderSubtle: isLight ? '#EEF2F6' : '#161C24',
    textPrimary: isLight ? '#0F172A' : '#E6EAF0',
    textSecondary: isLight ? '#475569' : '#8B96A8',
    textMuted: isLight ? '#94A3B8' : '#5A6678',
    inputBg: isLight ? '#F8FAFC' : '#0C1016',
    accentGreen: '#00C896',
    accentGreenHover: '#00B386',
    profit: '#18B981',
    loss: '#EF5B67',
    blue: '#3B82F6',
    shadowCard: isLight ? '0 4px 20px rgba(15, 23, 42, 0.06)' : 'none'
  };

  const validateEmail = (val: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val.trim()) {
      return 'Email address is required.';
    }
    if (!re.test(val.trim())) {
      return 'Enter a valid email address.';
    }
    return '';
  };

  const validatePassword = (val: string) => {
    if (!val) {
      return 'Password is required.';
    }
    if (val.length < 8) {
      return 'Password must be at least 8 characters.';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');

    if (authMode === 'FORGOT') {
      const eErr = validateEmail(email);
      setEmailError(eErr);
      if (eErr) return;

      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setForgotSuccess(true);
      }, 700);
      return;
    }

    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setEmailError(eErr);
    setPasswordError(pErr);

    if (eErr || pErr) return;

    setIsLoading(true);

    // Simulate authenticating against secure gateway
    setTimeout(() => {
      setIsLoading(false);
      loginUser(email, name || email.split('@')[0]);
      setActiveTab('CHART');
    }, 600);
  };

  const handleSocialLogin = (provider: 'Google' | 'GitHub') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      loginUser(`trader@${provider.toLowerCase()}.com`, `${provider} Trader`);
      setActiveTab('CHART');
    }, 500);
  };

  return (
    <div
      className="anamark-auth-page select-none"
      style={{
        backgroundColor: T.bgMain,
        color: T.textPrimary
      }}
    >
      {/* Subtle Radial Glow Accent */}
      <div className="anamark-auth-radial-glow" />

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 1. MINIMAL TOP NAVIGATION ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <header className="anamark-auth-header">
        {/* Top-Left: ANAMARK Logo */}
        <button
          type="button"
          onClick={() => setActiveTab('HOME')}
          className="anamark-auth-logo-btn"
          title="Return to Home"
        >
          <div
            className="anamark-auth-logo-icon"
            style={{
              backgroundColor: isLight ? 'rgba(0, 200, 150, 0.12)' : 'rgba(0, 200, 150, 0.15)'
            }}
          >
            <TrendingUp className="w-4 h-4" style={{ color: T.accentGreen }} />
          </div>
          <span className="font-extrabold text-sm tracking-tight" style={{ color: T.textPrimary }}>
            ANAMARK
          </span>
        </button>

        {/* Top-Right: Back to Platform & Theme Switcher */}
        <div className="anamark-auth-nav-actions">
          <button
            type="button"
            onClick={() => setActiveTab('CHART')}
            className="anamark-auth-nav-btn"
            style={{
              backgroundColor: isLight ? '#FFFFFF' : '#10151C',
              border: `1px solid ${T.border}`,
              color: T.textSecondary
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Back to Platform</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="anamark-auth-nav-btn"
            style={{
              backgroundColor: isLight ? '#FFFFFF' : '#10151C',
              border: `1px solid ${T.border}`,
              color: T.textSecondary
            }}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLight ? (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-500" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 2. CENTER TWO-COLUMN AUTHENTICATION CONTAINER ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <main className="anamark-auth-main">
        <div
          className="anamark-auth-card-container"
          style={{
            backgroundColor: T.bgCard,
            borderColor: T.border,
            boxShadow: T.shadowCard
          }}
        >
          {/* ────────────────────────────────────────────────────────── */}
          {/* ── LEFT PRODUCT BRANDING PANEL (~45% on Desktop) ── */}
          {/* ────────────────────────────────────────────────────────── */}
          <div
            className="anamark-auth-branding-panel"
            style={{
              backgroundColor: T.bgSurface,
              borderRightColor: T.border
            }}
          >
            {/* Branding Header & Headline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Brand Subtitle Pill */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(0, 200, 150, 0.3)',
                      backgroundColor: isLight ? 'rgba(0, 200, 150, 0.12)' : 'rgba(0, 200, 150, 0.15)'
                    }}
                  >
                    <TrendingUp style={{ width: '14px', height: '14px', color: T.accentGreen }} />
                  </div>
                  <span style={{ fontWeight: 800, fontSize: '14px', color: T.textPrimary }}>
                    ANAMARK
                  </span>
                </div>
                <p style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: T.textMuted }}>
                  Algorithmic Trading Intelligence
                </p>
              </div>

              {/* Main Headline */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h1 style={{ fontSize: '19px', fontWeight: 700, lineHeight: 1.3, color: T.textPrimary }}>
                  Trade Smarter.<br />
                  <span style={{ color: T.accentGreen }}>Validate Before You Risk.</span>
                </h1>
                <p style={{ fontSize: '11.5px', lineHeight: 1.5, color: T.textSecondary }}>
                  Build strategies in plain English, backtest them against historical data, validate risk, and practice execution in one intelligent trading environment.
                </p>
              </div>

              {/* 3 Compact Capabilities */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                      backgroundColor: 'rgba(0, 200, 150, 0.15)'
                    }}
                  >
                    <Check style={{ width: '10px', height: '10px', color: T.accentGreen, strokeWidth: 3 }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary }}>
                      AI Strategy Compiler
                    </h4>
                    <p style={{ fontSize: '11px', color: T.textSecondary }}>
                      Convert trading ideas into structured rules.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                      backgroundColor: 'rgba(0, 200, 150, 0.15)'
                    }}
                  >
                    <Check style={{ width: '10px', height: '10px', color: T.accentGreen, strokeWidth: 3 }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary }}>
                      Quantitative Backtesting
                    </h4>
                    <p style={{ fontSize: '11px', color: T.textSecondary }}>
                      Validate strategies using historical market data.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                      backgroundColor: 'rgba(0, 200, 150, 0.15)'
                    }}
                  >
                    <Check style={{ width: '10px', height: '10px', color: T.accentGreen, strokeWidth: 3 }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary }}>
                      Paper Trading
                    </h4>
                    <p style={{ fontSize: '11px', color: T.textSecondary }}>
                      Test execution before risking real capital.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Market Data Micro-Strip */}
            <div
              style={{
                marginTop: '24px',
                padding: '12px 14px',
                borderRadius: '10px',
                border: `1px solid ${T.border}`,
                backgroundColor: T.bgCard,
                fontFamily: 'monospace',
                fontSize: '11px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '4px',
                  borderBottom: `1px solid ${T.borderSubtle}`
                }}
              >
                <span style={{ fontSize: '9.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: T.textMuted }}>
                  Live Institutional Feed
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '9.5px', fontWeight: 700, color: '#10B981' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }}></span>
                  Connected
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: T.textSecondary }}>BTC/USD</span>
                <span style={{ fontWeight: 700, color: T.textPrimary }}>$64,960.31</span>
                <span style={{ fontWeight: 700, color: T.profit }}>+0.42%</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: T.textSecondary }}>EUR/USD</span>
                <span style={{ fontWeight: 700, color: T.textPrimary }}>1.1682</span>
                <span style={{ fontWeight: 700, color: T.loss }}>-0.13%</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: T.textSecondary }}>XAU/USD</span>
                <span style={{ fontWeight: 700, color: T.textPrimary }}>$3,398.21</span>
                <span style={{ fontWeight: 700, color: T.profit }}>+0.28%</span>
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────── */}
          {/* ── RIGHT LOGIN / SIGN UP FORM (~55% on Desktop) ── */}
          {/* ────────────────────────────────────────────────────────── */}
          <div className="anamark-auth-form-panel">
            {/* Mobile Header with Logo */}
            <div className="anamark-auth-mobile-header" style={{ borderColor: T.border }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 200, 150, 0.3)',
                    backgroundColor: isLight ? 'rgba(0, 200, 150, 0.12)' : 'rgba(0, 200, 150, 0.15)'
                  }}
                >
                  <TrendingUp style={{ width: '14px', height: '14px', color: T.accentGreen }} />
                </div>
                <span style={{ fontWeight: 800, fontSize: '14px', color: T.textPrimary }}>
                  ANAMARK
                </span>
              </div>
              <span style={{ fontSize: '10px', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.05em', color: T.textMuted }}>
                Auth Portal
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Form Heading */}
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: T.textPrimary }}>
                  {authMode === 'LOGIN' && 'Welcome back'}
                  {authMode === 'REGISTER' && 'Create your account'}
                  {authMode === 'FORGOT' && 'Reset your password'}
                </h2>
                <p style={{ fontSize: '12px', marginTop: '4px', color: T.textSecondary }}>
                  {authMode === 'LOGIN' && 'Sign in to continue to ANAMARK.'}
                  {authMode === 'REGISTER' && 'Start validating strategies with institutional precision.'}
                  {authMode === 'FORGOT' && 'Enter your email to receive recovery instructions.'}
                </p>
              </div>

              {/* General Error Banner */}
              {generalError && (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px',
                    border: '1px solid rgba(239, 91, 103, 0.3)',
                    backgroundColor: 'rgba(239, 91, 103, 0.08)',
                    color: T.loss
                  }}
                >
                  <AlertCircle style={{ width: '16px', height: '16px', flexShrink: 0 }} />
                  <span>{generalError}</span>
                </div>
              )}

              {/* Forgot Password Success Message */}
              {forgotSuccess && authMode === 'FORGOT' ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    padding: '16px',
                    borderRadius: '10px',
                    border: `1px solid ${T.border}`,
                    backgroundColor: T.bgSurface
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: T.profit }}>
                    <CheckCircle2 style={{ width: '18px', height: '18px' }} />
                    <span style={{ fontSize: '12px', fontWeight: 700 }}>Reset link transmitted</span>
                  </div>
                  <p style={{ fontSize: '12px', lineHeight: 1.5, color: T.textSecondary }}>
                    If an account is associated with <strong>{email}</strong>, a secure password reset link has been dispatched.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotSuccess(false);
                      setAuthMode('LOGIN');
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 700,
                      border: `1px solid ${T.border}`,
                      backgroundColor: T.bgCard,
                      color: T.textPrimary,
                      cursor: 'pointer'
                    }}
                  >
                    Return to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} noValidate>
                  {/* Name field on Register */}
                  {authMode === 'REGISTER' && (
                    <div>
                      <label className="anamark-auth-label" style={{ color: T.textSecondary }}>
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Alex Vance"
                        className="anamark-auth-input"
                        style={{
                          backgroundColor: T.inputBg,
                          border: `1px solid ${T.border}`,
                          color: T.textPrimary
                        }}
                      />
                    </div>
                  )}

                  {/* EMAIL ADDRESS */}
                  <div>
                    <label className="anamark-auth-label" style={{ color: T.textSecondary }}>
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      onBlur={() => setEmailError(validateEmail(email))}
                      placeholder="you@example.com"
                      className="anamark-auth-input"
                      style={{
                        backgroundColor: T.inputBg,
                        border: `1px solid ${emailError ? T.loss : T.border}`,
                        color: T.textPrimary
                      }}
                    />
                    {emailError && (
                      <p style={{ fontSize: '11px', fontWeight: 500, color: T.loss, marginTop: '4px' }}>
                        {emailError}
                      </p>
                    )}
                  </div>

                  {/* PASSWORD */}
                  {authMode !== 'FORGOT' && (
                    <div>
                      <label className="anamark-auth-label" style={{ color: T.textSecondary }}>
                        PASSWORD
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={e => {
                            setPassword(e.target.value);
                            if (passwordError) setPasswordError('');
                          }}
                          onBlur={() => setPasswordError(validatePassword(password))}
                          placeholder="Enter your password"
                          className="anamark-auth-input"
                          style={{
                            paddingRight: '38px',
                            backgroundColor: T.inputBg,
                            border: `1px solid ${passwordError ? T.loss : T.border}`,
                            color: T.textPrimary
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            padding: '4px',
                            cursor: 'pointer',
                            color: T.textMuted,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title={showPassword ? 'Hide password' : 'Show password'}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff style={{ width: '15px', height: '15px' }} /> : <Eye style={{ width: '15px', height: '15px' }} />}
                        </button>
                      </div>
                      {passwordError && (
                        <p style={{ fontSize: '11px', fontWeight: 500, color: T.loss, marginTop: '4px' }}>
                          {passwordError}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Remember Me & Forgot Password Row */}
                  {authMode === 'LOGIN' && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: T.textSecondary }}>
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={e => setRememberMe(e.target.checked)}
                          style={{ width: '14px', height: '14px', cursor: 'pointer', accentColor: '#00C896' }}
                        />
                        <span style={{ fontSize: '12px' }}>Remember me</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode('FORGOT');
                          setEmailError('');
                          setPasswordError('');
                          setGeneralError('');
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          fontSize: '12px',
                          fontWeight: 500,
                          color: T.blue,
                          cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  {/* Primary Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="anamark-auth-primary-btn"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 style={{ width: '15px', height: '15px' }} className="animate-spin" />
                        <span>{authMode === 'LOGIN' ? 'Signing in...' : authMode === 'REGISTER' ? 'Creating account...' : 'Sending link...'}</span>
                      </>
                    ) : (
                      <>
                        <span>{authMode === 'LOGIN' ? 'Sign In →' : authMode === 'REGISTER' ? 'Create Account →' : 'Send Recovery Link →'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* ── 6. SOCIAL / ALTERNATIVE LOGIN ── */}
              {/* ────────────────────────────────────────────────────────── */}
              {authMode !== 'FORGOT' && (
                <div>
                  <div className="anamark-auth-divider">
                    <div className="anamark-auth-divider-line" style={{ borderColor: T.border }} />
                    <span
                      className="anamark-auth-divider-text"
                      style={{
                        backgroundColor: T.bgCard,
                        color: T.textMuted
                      }}
                    >
                      OR CONTINUE WITH
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    {/* Google Login */}
                    <button
                      type="button"
                      onClick={() => handleSocialLogin('Google')}
                      disabled={isLoading}
                      className="anamark-auth-social-btn"
                      style={{
                        backgroundColor: isLight ? '#FAFBFC' : '#0C1016',
                        border: `1px solid ${T.border}`,
                        color: T.textPrimary
                      }}
                    >
                      <svg style={{ width: '14px', height: '14px' }} viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span>Google</span>
                    </button>

                    {/* GitHub Login */}
                    <button
                      type="button"
                      onClick={() => handleSocialLogin('GitHub')}
                      disabled={isLoading}
                      className="anamark-auth-social-btn"
                      style={{
                        backgroundColor: isLight ? '#FAFBFC' : '#0C1016',
                        border: `1px solid ${T.border}`,
                        color: T.textPrimary
                      }}
                    >
                      <svg style={{ width: '14px', height: '14px' }} fill="currentColor" viewBox="0 0 24 24">
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span>GitHub</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* ── 7. SIGN UP / SIGN IN TOGGLE ── */}
              {/* ────────────────────────────────────────────────────────── */}
              <div style={{ paddingTop: '8px', textAlign: 'center', fontSize: '12px', color: T.textSecondary }}>
                {authMode === 'LOGIN' ? (
                  <p>
                    Don't have an ANAMARK account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('REGISTER');
                        setEmailError('');
                        setPasswordError('');
                        setGeneralError('');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        fontWeight: 700,
                        color: T.accentGreen,
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Create Account →
                    </button>
                  </p>
                ) : authMode === 'REGISTER' ? (
                  <p>
                    Already have an ANAMARK account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('LOGIN');
                        setEmailError('');
                        setPasswordError('');
                        setGeneralError('');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        fontWeight: 700,
                        color: T.accentGreen,
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Sign In →
                    </button>
                  </p>
                ) : (
                  <p>
                    Remember your password?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('LOGIN');
                        setEmailError('');
                        setPasswordError('');
                        setGeneralError('');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        fontWeight: 700,
                        color: T.accentGreen,
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Sign In →
                    </button>
                  </p>
                )}
              </div>
            </div>

            {/* ────────────────────────────────────────────────────────── */}
            {/* ── 8. SECURITY INDICATOR ── */}
            {/* ────────────────────────────────────────────────────────── */}
            <div
              style={{
                marginTop: '20px',
                paddingTop: '14px',
                borderTop: `1px solid ${T.borderSubtle}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '11px',
                color: T.textMuted
              }}
            >
              <Lock style={{ width: '14px', height: '14px', flexShrink: 0, color: T.accentGreen }} />
              <span>
                <strong style={{ color: T.textSecondary }}>Secure authentication</strong> · Your credentials are encrypted and protected.
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 12. FOOTER ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <footer className="anamark-auth-footer" style={{ color: T.textMuted }}>
        <span>© 2026 ANAMARK · Algorithmic Trading Intelligence</span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            type="button"
            onClick={() => setActiveTab('HOME')}
            style={{ background: 'none', border: 'none', padding: 0, color: T.textMuted, cursor: 'pointer', fontSize: '11px', textDecoration: 'underline' }}
          >
            Privacy Policy
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => setActiveTab('HOME')}
            style={{ background: 'none', border: 'none', padding: 0, color: T.textMuted, cursor: 'pointer', fontSize: '11px', textDecoration: 'underline' }}
          >
            Terms of Service
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => setActiveTab('HOME')}
            style={{ background: 'none', border: 'none', padding: 0, color: T.textMuted, cursor: 'pointer', fontSize: '11px', textDecoration: 'underline' }}
          >
            Security Architecture
          </button>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
