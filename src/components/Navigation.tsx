import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();

  const links = [
    { to: '/', label: '홈', icon: '🏠' },
    { to: '/browse', label: '커피 탐색', icon: '☕' },
    { to: '/map', label: '세계 지도', icon: '🗺️' },
    { to: '/quiz', label: '퀴즈', icon: '🧠' },
    { to: '/flashcard', label: '플래시카드', icon: '📚' },
  ];

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #2d1a0e 0%, #1a0f0a 100%)',
      borderBottom: '1px solid #4a2f1a',
      padding: '0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '8px',
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
          marginRight: '24px',
          padding: '16px 0',
        }}>
          <span style={{ fontSize: '24px' }}>☕</span>
          <span style={{ color: '#d4a574', fontWeight: 700, fontSize: '18px', whiteSpace: 'nowrap' }}>
            Coffee World
          </span>
        </Link>

        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: location.pathname === link.to ? 600 : 400,
              color: location.pathname === link.to ? '#d4a574' : '#a0816a',
              background: location.pathname === link.to ? 'rgba(212, 165, 116, 0.15)' : 'transparent',
              transition: 'all 0.2s',
            }}
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
