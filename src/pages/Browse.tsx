import { useState } from 'react';
import { coffees, type Coffee } from '../data/coffees';
import FlavorChart from '../components/FlavorChart';

const roastColors = {
  light: '#e8c97a',
  'medium-light': '#d4a040',
  medium: '#b87030',
  'medium-dark': '#8b4820',
  dark: '#4a2010',
};

const roastLabels = {
  light: '라이트',
  'medium-light': '미디엄 라이트',
  medium: '미디엄',
  'medium-dark': '미디엄 다크',
  dark: '다크',
};

const continentLabels = {
  africa: '아프리카',
  americas: '아메리카',
  asia: '아시아',
  oceania: '오세아니아',
};

export default function Browse() {
  const [selected, setSelected] = useState<Coffee | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = coffees.filter(c => {
    const matchFilter = filter === 'all' || c.continent === filter || c.roast === filter;
    const matchSearch = c.nameKo.includes(search) || c.countryKo.includes(search) ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.flavorNotesKo.some(f => f.includes(search));
    return matchFilter && matchSearch;
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#f5e6d3', marginBottom: '8px' }}>
        ☕ 커피 탐색
      </h1>
      <p style={{ color: '#a0816a', marginBottom: '32px' }}>
        세계 각지의 유명 커피를 탐색해보세요. 클릭하면 상세 정보를 볼 수 있습니다.
      </p>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="커피 이름, 나라, 풍미로 검색..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex: '1 1 200px',
            padding: '10px 16px',
            background: '#2d1a0e',
            border: '1px solid #4a2f1a',
            borderRadius: '8px',
            color: '#f5e6d3',
            fontSize: '14px',
            outline: 'none',
          }}
        />
        {['all', 'africa', 'americas', 'asia', 'light', 'medium', 'dark'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '10px 16px',
              background: filter === f ? 'rgba(212,165,116,0.2)' : '#2d1a0e',
              border: `1px solid ${filter === f ? '#d4a574' : '#4a2f1a'}`,
              borderRadius: '8px',
              color: filter === f ? '#d4a574' : '#a0816a',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            {f === 'all' ? '전체' : continentLabels[f as keyof typeof continentLabels] || roastLabels[f as keyof typeof roastLabels] || f}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '24px' }}>
        {/* Coffee Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: selected ? 'repeat(auto-fill, minmax(180px, 1fr))' : 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '16px',
          flex: '1 1 auto',
          alignContent: 'start',
        }}>
          {filtered.map(coffee => (
            <div
              key={coffee.id}
              onClick={() => setSelected(selected?.id === coffee.id ? null : coffee)}
              style={{
                background: selected?.id === coffee.id
                  ? 'linear-gradient(135deg, #3d2510, #2d1a0e)'
                  : 'linear-gradient(135deg, #2d1a0e, #1f1108)',
                border: `1px solid ${selected?.id === coffee.id ? '#d4a574' : '#4a2f1a'}`,
                borderRadius: '16px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                if (selected?.id !== coffee.id)
                  (e.currentTarget as HTMLElement).style.borderColor = '#7a5c3f';
              }}
              onMouseLeave={e => {
                if (selected?.id !== coffee.id)
                  (e.currentTarget as HTMLElement).style.borderColor = '#4a2f1a';
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>{coffee.flag}</div>
              <div style={{ fontSize: '13px', color: '#a0816a', marginBottom: '4px' }}>
                {coffee.countryKo}
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#f5e6d3', marginBottom: '8px', lineHeight: 1.3 }}>
                {coffee.nameKo}
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '2px 8px',
                  background: `${roastColors[coffee.roast]}22`,
                  color: roastColors[coffee.roast],
                  border: `1px solid ${roastColors[coffee.roast]}44`,
                  borderRadius: '4px',
                  fontSize: '11px',
                }}>
                  {coffee.roastKo}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '8px' }}>
                {coffee.flavorNotesKo.slice(0, 2).map(note => (
                  <span key={note} style={{
                    padding: '2px 6px',
                    background: 'rgba(160,129,106,0.15)',
                    color: '#a0816a',
                    borderRadius: '4px',
                    fontSize: '11px',
                  }}>
                    {note}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{
            width: '340px',
            flexShrink: 0,
            background: 'linear-gradient(135deg, #2d1a0e, #1f1108)',
            border: '1px solid #4a2f1a',
            borderRadius: '16px',
            padding: '28px',
            position: 'sticky',
            top: '80px',
            maxHeight: 'calc(100vh - 100px)',
            overflowY: 'auto',
          }}>
            <button
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute', top: '16px', right: '16px',
                background: 'none', border: 'none', color: '#a0816a',
                cursor: 'pointer', fontSize: '18px',
              }}
            >✕</button>

            <div style={{ fontSize: '40px', marginBottom: '8px' }}>{selected.flag}</div>
            <div style={{ fontSize: '13px', color: '#a0816a', marginBottom: '4px' }}>
              {selected.countryKo} · {selected.regionKo}
            </div>
            <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#f5e6d3', margin: '0 0 16px' }}>
              {selected.nameKo}
            </h2>
            <p style={{ fontSize: '13px', color: '#a0816a', marginBottom: '4px' }}>
              {selected.name}
            </p>

            {selected.grade && (
              <span style={{
                display: 'inline-block',
                padding: '4px 10px',
                background: 'rgba(232,168,62,0.15)',
                color: '#e8a83e',
                border: '1px solid rgba(232,168,62,0.3)',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 600,
                marginBottom: '16px',
              }}>
                등급: {selected.grade}
              </span>
            )}

            <p style={{ fontSize: '14px', color: '#c0a08a', lineHeight: 1.7, marginBottom: '20px' }}>
              {selected.descriptionKo}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              {[
                { label: '고도', value: selected.altitude },
                { label: '가공', value: selected.processKo },
                { label: '로스팅', value: selected.roastKo },
                { label: '대륙', value: continentLabels[selected.continent] },
              ].map(item => (
                <div key={item.label} style={{
                  background: '#1a0f0a',
                  borderRadius: '8px',
                  padding: '10px',
                }}>
                  <div style={{ fontSize: '11px', color: '#7a5c3f', marginBottom: '2px' }}>{item.label}</div>
                  <div style={{ fontSize: '13px', color: '#d4a574', fontWeight: 600 }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '13px', color: '#a0816a', marginBottom: '8px' }}>풍미 노트</div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {selected.flavorNotesKo.map(note => (
                  <span key={note} style={{
                    padding: '4px 10px',
                    background: 'rgba(212,165,116,0.12)',
                    color: '#d4a574',
                    border: '1px solid rgba(212,165,116,0.2)',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}>
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '13px', color: '#a0816a', marginBottom: '10px' }}>풍미 프로파일</div>
              <FlavorChart
                acidity={selected.acidity}
                body={selected.body}
                sweetness={selected.sweetness}
                bitterness={selected.bitterness}
              />
            </div>
          </div>
        )}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '64px', color: '#7a5c3f' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>☕</div>
          <p>검색 결과가 없습니다</p>
        </div>
      )}
    </div>
  );
}
