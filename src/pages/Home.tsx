import { Link } from 'react-router-dom';
import { coffees } from '../data/coffees';

export default function Home() {
  const continentCounts = {
    africa: coffees.filter(c => c.continent === 'africa').length,
    americas: coffees.filter(c => c.continent === 'americas').length,
    asia: coffees.filter(c => c.continent === 'asia').length,
    oceania: coffees.filter(c => c.continent === 'oceania').length,
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #2d1a0e 0%, #1a0f0a 50%, #0d0805 100%)',
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(212,165,116,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(196,113,74,0.08) 0%, transparent 50%)',
        }} />
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>☕</div>
          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 800,
            color: '#f5e6d3',
            margin: '0 0 16px',
            lineHeight: 1.2,
          }}>
            세계 커피 여행
          </h1>
          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#a0816a',
            margin: '0 0 40px',
            lineHeight: 1.6,
          }}>
            전 세계 주요 커피 산지를 탐험하고,<br />
            퀴즈와 플래시카드로 커피 지식을 쌓아보세요.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/browse" style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #c4714a, #e8a83e)',
              color: '#fff',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '16px',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}>
              ☕ 커피 탐색하기
            </Link>
            <Link to="/map" style={{
              padding: '14px 28px',
              background: 'rgba(212, 165, 116, 0.15)',
              color: '#d4a574',
              border: '1px solid rgba(212, 165, 116, 0.3)',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '16px',
            }}>
              🗺️ 지도로 탐험하기
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '48px 24px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '48px',
        }}>
          {[
            { label: '총 커피 수', value: coffees.length, icon: '☕', color: '#c4714a' },
            { label: '아프리카', value: continentCounts.africa, icon: '🌍', color: '#e8a83e' },
            { label: '아메리카', value: continentCounts.americas, icon: '🌎', color: '#d4a574' },
            { label: '아시아/오세아니아', value: continentCounts.asia + continentCounts.oceania, icon: '🌏', color: '#7a9a6a' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'linear-gradient(135deg, #2d1a0e, #1f1108)',
              border: '1px solid #4a2f1a',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '14px', color: '#a0816a', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Feature Cards */}
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#f5e6d3', marginBottom: '24px' }}>
          무엇을 배울까요?
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {[
            {
              title: '커피 정보 탐색',
              desc: '12개 국가의 유명 커피 원산지, 풍미 프로파일, 재배 고도, 가공 방식을 자세히 알아보세요.',
              icon: '☕',
              color: '#c4714a',
              link: '/browse',
              linkLabel: '탐색 시작',
            },
            {
              title: '세계 지도 탐험',
              desc: '인터랙티브 지도에서 각 커피 산지를 클릭하여 원산지별 특징을 시각적으로 확인하세요.',
              icon: '🗺️',
              color: '#e8a83e',
              link: '/map',
              linkLabel: '지도 보기',
            },
            {
              title: '퀴즈로 테스트',
              desc: '커피 지식을 퀴즈로 테스트해보세요. 10가지 문제로 당신의 커피 전문성을 확인하세요.',
              icon: '🧠',
              color: '#7a9a6a',
              link: '/quiz',
              linkLabel: '퀴즈 시작',
            },
            {
              title: '플래시카드 학습',
              desc: '플래시카드로 각 커피의 특징을 암기하세요. 앞면에는 이름, 뒷면에는 상세 정보가 있습니다.',
              icon: '📚',
              color: '#6a7a9a',
              link: '/flashcard',
              linkLabel: '학습 시작',
            },
          ].map(card => (
            <Link key={card.title} to={card.link} style={{
              background: 'linear-gradient(135deg, #2d1a0e, #1f1108)',
              border: '1px solid #4a2f1a',
              borderRadius: '16px',
              padding: '28px',
              textDecoration: 'none',
              display: 'block',
              transition: 'transform 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              (e.currentTarget as HTMLElement).style.borderColor = card.color;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.borderColor = '#4a2f1a';
            }}
            >
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>{card.icon}</div>
              <h3 style={{ color: '#f5e6d3', fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>
                {card.title}
              </h3>
              <p style={{ color: '#a0816a', fontSize: '14px', lineHeight: 1.6, marginBottom: '16px' }}>
                {card.desc}
              </p>
              <span style={{ color: card.color, fontSize: '14px', fontWeight: 600 }}>
                {card.linkLabel} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
