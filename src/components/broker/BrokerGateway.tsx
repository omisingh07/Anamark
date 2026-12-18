import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  Webhook,
  Copy,
  Check,
  ShieldCheck,
  Zap,
  Lock,
  Globe
} from 'lucide-react';

export const BrokerGateway: React.FC = () => {
  const { brokers, updateBroker, t, theme } = useTrading();
  const isLight = theme === 'light';
  const [copiedPayload, setCopiedPayload] = useState<string | null>(null);

  const T = {
    bgPrimary: isLight ? '#F6F8FA' : '#070A10',
    bgSecondary: isLight ? '#EEF2F6' : '#0C111C',
    bgCard: isLight ? '#FFFFFF' : '#0C111C',
    bgDeep: isLight ? '#F8FAFC' : '#070A10',
    border: isLight ? '#E3E8EF' : 'rgba(255,255,255,0.10)',
    borderSubtle: isLight ? '#EEF2F6' : 'rgba(255,255,255,0.05)',
    textPrimary: isLight ? '#0F172A' : '#FFFFFF',
    textSecondary: isLight ? '#475569' : '#94A3B8',
    textMuted: isLight ? '#94A3B8' : '#64748B',
    badgeCyanBg: isLight ? 'rgba(6, 182, 212, 0.08)' : 'rgba(6, 182, 212, 0.20)',
    badgeCyanBorder: isLight ? 'rgba(6, 182, 212, 0.3)' : 'rgba(6, 182, 212, 0.40)',
    badgeCyanText: isLight ? '#0891B2' : '#67E8F9',
  };

  const sampleWebhookJson = {
    action: 'BUY',
    symbol: 'XAU/USD',
    quantity: 1.0,
    orderType: 'MARKET',
    strategy: 'Gold ICT 5m Silver Bullet',
    secretToken: 'ANAMARK_SEC_9941_LIVE_SIG',
    stopLossPrice: 2665.40,
    takeProfitPrice: 2712.50,
    timestamp: '2026-08-08T00:45:00Z'
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPayload(id);
    setTimeout(() => setCopiedPayload(null), 2500);
  };

  return (
    <div
      style={{
        flex: 1,
        padding: '24px',
        overflowY: 'auto',
        backgroundColor: T.bgPrimary,
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Top Banner */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          borderBottom: `1px solid ${T.border}`,
          paddingBottom: '20px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>{t.navBrokers}</h2>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: 700,
                backgroundColor: T.badgeCyanBg,
                color: T.badgeCyanText,
                border: `1px solid ${T.badgeCyanBorder}`,
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <ShieldCheck style={{ width: '13px', height: '13px' }} />
              <span>Zero-Latency API Bridge</span>
            </span>
          </div>
          <p style={{ fontSize: '12px', color: T.textSecondary, margin: 0 }}>
            Connect institutional accounts or automate TradingView alerts directly via webhook endpoints.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            fontFamily: 'monospace',
            color: '#10B981',
            backgroundColor: isLight ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.10)',
            padding: '6px 14px',
            borderRadius: '12px',
            border: `1px solid ${isLight ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.30)'}`
          }}
        >
          <Globe style={{ width: '16px', height: '16px' }} />
          <span>Gateway Status: Active &amp; Listening</span>
        </div>
      </div>

      {/* Broker Integrations Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {brokers.map(broker => (
          <div
            key={broker.id}
            style={{
              padding: '24px',
              borderRadius: '16px',
              border: broker.connected
                ? `1px solid ${isLight ? 'rgba(16,185,129,0.4)' : 'rgba(0,242,157,0.3)'}`
                : `1px solid ${T.border}`,
              backgroundColor: T.bgCard,
              boxShadow: broker.connected
                ? (isLight ? '0 0 0 0 transparent' : '0 0 25px rgba(0,242,157,0.06)')
                : 'none',
              opacity: broker.connected ? 1 : 0.85,
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={broker.logo}
                  alt={broker.name}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    border: `1px solid ${T.border}`
                  }}
                />
                <div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: T.textPrimary, margin: '0 0 2px 0' }}>{broker.name}</h3>
                  <p style={{ fontSize: '11px', color: T.textSecondary, fontFamily: 'monospace', margin: 0 }}>
                    Assets: {broker.supportedAssets.join(', ')}
                  </p>
                </div>
              </div>

              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  fontSize: '10px',
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  backgroundColor: broker.connected
                    ? (isLight ? 'rgba(16,185,129,0.1)' : 'rgba(16,185,129,0.2)')
                    : T.badgeCyanBg,
                  color: broker.connected ? '#10B981' : T.badgeCyanText,
                  border: `1px solid ${broker.connected
                    ? (isLight ? 'rgba(16,185,129,0.3)' : 'rgba(16,185,129,0.4)')
                    : T.badgeCyanBorder}`
                }}
              >
                {broker.connected ? 'CONNECTED' : 'SANDBOX_READY'}
              </span>
            </div>

            {/* Testnet / Sandbox Toggle */}
            <div
              style={{
                padding: '12px',
                borderRadius: '10px',
                backgroundColor: isLight ? '#F8FAFC' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${T.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '11px',
                fontFamily: 'monospace'
              }}
            >
              <span style={{ color: T.textSecondary }}>Sandbox / Testnet Mode:</span>
              <button
                onClick={() => updateBroker({ ...broker, isTestnet: !broker.isTestnet })}
                style={{
                  padding: '4px 12px',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '11px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: broker.isTestnet
                    ? (isLight ? 'rgba(16,185,129,0.1)' : 'rgba(16,185,129,0.2)')
                    : (isLight ? 'rgba(244,63,94,0.1)' : 'rgba(244,63,94,0.2)'),
                  color: broker.isTestnet ? '#10B981' : '#F43F5E'
                }}
              >
                {broker.isTestnet ? 'TESTNET (SAFE)' : 'LIVE EXECUTION'}
              </button>
            </div>

            {/* Masked Credentials */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px', fontFamily: 'monospace' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: T.bgDeep,
                  padding: '10px',
                  borderRadius: '8px',
                  border: `1px solid ${T.borderSubtle}`
                }}
              >
                <span style={{ color: T.textSecondary }}>API Key:</span>
                <span style={{ color: T.textPrimary }}>{broker.apiKeyMasked}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: T.bgDeep,
                  padding: '10px',
                  borderRadius: '8px',
                  border: `1px solid ${T.borderSubtle}`
                }}
              >
                <span style={{ color: T.textSecondary }}>Secret:</span>
                <span style={{ color: T.textSecondary, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Lock style={{ width: '12px', height: '12px', color: T.badgeCyanText }} />
                  {broker.apiSecretMasked}
                </span>
              </div>
            </div>

            {/* Webhook Endpoint for TradingView */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, color: T.textSecondary, letterSpacing: '0.04em' }}>
                Dedicated Webhook Receiver:
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="text"
                  readOnly
                  value={broker.webhookUrl}
                  style={{
                    flex: 1,
                    padding: '6px 10px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    color: T.textSecondary,
                    backgroundColor: T.bgDeep,
                    border: `1px solid ${T.border}`,
                    borderRadius: '10px',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={() => copyToClipboard(broker.webhookUrl, broker.id)}
                  style={{
                    padding: '8px',
                    borderRadius: '10px',
                    backgroundColor: isLight ? '#F1F5F9' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${T.border}`,
                    color: T.badgeCyanText,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.15s'
                  }}
                  title="Copy Webhook URL"
                >
                  {copiedPayload === broker.id ? <Check style={{ width: '16px', height: '16px', color: '#10B981' }} /> : <Copy style={{ width: '16px', height: '16px' }} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TradingView Webhook Automation Hub */}
      <div
        style={{
          backgroundColor: T.bgCard,
          border: `1px solid ${isLight ? 'rgba(6,182,212,0.3)' : 'rgba(6,182,212,0.30)'}`,
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                padding: '8px',
                borderRadius: '10px',
                backgroundColor: T.badgeCyanBg,
                color: T.badgeCyanText
              }}
            >
              <Webhook style={{ width: '20px', height: '20px' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: T.textPrimary, margin: '0 0 2px 0' }}>
                TradingView Alert Webhook JSON Payload
              </h3>
              <p style={{ fontSize: '12px', color: T.textSecondary, margin: 0 }}>
                Paste this standardized JSON payload into your TradingView Alert Message box for instantaneous 0-delay execution.
              </p>
            </div>
          </div>

          <button
            onClick={() => copyToClipboard(JSON.stringify(sampleWebhookJson, null, 2), 'tv_payload')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              backgroundColor: '#00C896',
              border: '1px solid #00B386',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              flexShrink: 0
            }}
          >
            {copiedPayload === 'tv_payload' ? (
              <>
                <Check style={{ width: '16px', height: '16px' }} />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy style={{ width: '16px', height: '16px' }} />
                <span>Copy JSON Payload</span>
              </>
            )}
          </button>
        </div>

        <pre
          style={{
            padding: '16px',
            borderRadius: '10px',
            backgroundColor: T.bgDeep,
            border: `1px solid ${T.border}`,
            fontSize: '12px',
            fontFamily: 'monospace',
            color: '#10B981',
            overflowX: 'auto',
            margin: 0
          }}
        >
          {JSON.stringify(sampleWebhookJson, null, 2)}
        </pre>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', fontSize: '12px' }}>
          <div
            style={{
              padding: '12px',
              borderRadius: '10px',
              backgroundColor: isLight ? '#F8FAFC' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${T.border}`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px'
            }}
          >
            <Zap style={{ width: '16px', height: '16px', color: '#10B981', marginTop: '2px', flexShrink: 0 }} />
            <span style={{ color: T.textSecondary }}>
              Sub-15ms webhook execution direct to broker memory pool.
            </span>
          </div>

          <div
            style={{
              padding: '12px',
              borderRadius: '10px',
              backgroundColor: isLight ? '#F8FAFC' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${T.border}`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px'
            }}
          >
            <ShieldCheck style={{ width: '16px', height: '16px', color: T.badgeCyanText, marginTop: '2px', flexShrink: 0 }} />
            <span style={{ color: T.textSecondary }}>
              HMAC-SHA256 encrypted signatures on every alert webhook.
            </span>
          </div>

          <div
            style={{
              padding: '12px',
              borderRadius: '10px',
              backgroundColor: isLight ? '#F8FAFC' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${T.border}`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px'
            }}
          >
            <Lock style={{ width: '16px', height: '16px', color: '#A855F7', marginTop: '2px', flexShrink: 0 }} />
            <span style={{ color: T.textSecondary }}>
              Automatic Stop-Loss &amp; Take-Profit bracket attachment on fill.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
