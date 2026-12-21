import { ImageResponse } from 'next/og';
import { personalInfo } from '@/data/portfolio';

export const runtime = 'nodejs';
export const alt = `${personalInfo.name} — Full Stack Developer | MERN, Next.js & AI`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  const host = new URL(personalInfo.siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 76px',
          backgroundColor: '#08090D',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(99, 102, 241, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.16), transparent 45%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                backgroundColor: 'rgba(99, 102, 241, 0.22)',
                border: '1.5px solid rgba(99, 102, 241, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: '800',
                color: '#A5B4FC',
              }}
            >
              {personalInfo.initials}
            </div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#E2E8F0' }}>
              {host}
            </div>
          </div>

          <div
            style={{
              padding: '8px 20px',
              borderRadius: '999px',
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              fontSize: '16px',
              fontWeight: '600',
              color: '#6EE7B7',
            }}
          >
            Available for Full-Stack &amp; AI Roles
          </div>
        </div>

        {/* Center Hero */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: '900',
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#FFFFFF',
            }}
          >
            {personalInfo.name}
          </div>
          <div
            style={{
              fontSize: '30px',
              fontWeight: '700',
              color: '#818CF8',
            }}
          >
            Full Stack Developer • MERN, Next.js &amp; TypeScript
          </div>
          <div
            style={{
              fontSize: '22px',
              color: '#94A3B8',
              maxWidth: '940px',
              lineHeight: 1.4,
            }}
          >
            Real-time systems (Socket.IO, WebRTC, Mediasoup), admin dashboards, privacy-first web apps, and AI voice agents.
          </div>
        </div>

        {/* Bottom Skills & Location */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#94A3B8',
          }}
        >
          <div style={{ display: 'flex', gap: '12px' }}>
            <span>Next.js 16</span>
            <span>•</span>
            <span>Node.js</span>
            <span>•</span>
            <span>MongoDB &amp; PostgreSQL</span>
            <span>•</span>
            <span>WebRTC</span>
            <span>•</span>
            <span>Gemini &amp; LiveKit</span>
          </div>
          <div style={{ color: '#E2E8F0', fontWeight: '600' }}>Raipur, India</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
