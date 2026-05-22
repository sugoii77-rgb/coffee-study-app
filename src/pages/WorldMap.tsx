// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';
import { useState } from 'react';
import { coffees, type Coffee } from '../data/coffees';
import FlavorChart from '../components/FlavorChart';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const continentColors: Record<string, string> = {
  africa: '#e8a83e',
  americas: '#c4714a',
  asia: '#7a9a6a',
  oceania: '#6a7a9a',
};

export default function WorldMap() {
  const [selected, setSelected] = useState<Coffee | null>(null);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#f5e6d3', marginBottom: '8px' }}>
        🗺️ 세계 커피 지도
      </h1>
      <p style={{ color: '#a0816a', marginBottom: '24px' }}>
        지도의 마커를 클릭하여 해당 커피 산지 정보를 확인하세요.
      </p>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {Object.entries(continentColors).map(([key, color]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: color }} />
            <span style={{ fontSize: '13px', color: '#a0816a' }}>
              {key === 'africa' ? '아프리카' : key === 'americas' ? '아메리카' : key === 'asia' ? '아시아' : '오세아니아'}
            </span>
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: '24px',
        flexWrap: 'wrap',
      }}>
        {/* Map */}
        <div style={{
          flex: '1 1 500px',
          background: 'linear-gradient(135deg, #1a0f0a, #0d0805)',
          border: '1px solid #4a2f1a',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <ComposableMap
            projection="geoMercator"
            style={{ width: '100%', height: 'auto' }}
          >
            <ZoomableGroup>
              <Geographies geography={GEO_URL}>
                {({ geographies }: { geographies: any[] }) =>
                  geographies.map((geo: any) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#2d1a0e"
                      stroke="#4a2f1a"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: '#3d2510', outline: 'none' },
                        pressed: { outline: 'none' },
                      }}
                    />
                  ))
                }
              </Geographies>

              {coffees.map(coffee => (
                <Marker
                  key={coffee.id}
                  coordinates={coffee.coordinates}
                  onClick={() => setSelected(selected?.id === coffee.id ? null : coffee)}
                  onMouseEnter={() => {}}
                  onMouseLeave={() => {}}
                >
                  <circle
                    r={selected?.id === coffee.id ? 8 : 6}
                    fill={continentColors[coffee.continent]}
                    stroke="#1a0f0a"
                    strokeWidth={2}
                    style={{ cursor: 'pointer', transition: 'r 0.2s' }}
                  />
                  <circle
                    r={selected?.id === coffee.id ? 14 : 0}
                    fill="none"
                    stroke={continentColors[coffee.continent]}
                    strokeWidth={1.5}
                    opacity={0.5}
                  />
                </Marker>
              ))}
            </ZoomableGroup>
          </ComposableMap>

          <div style={{
            position: 'absolute', bottom: '12px', right: '12px',
            fontSize: '12px', color: '#7a5c3f',
          }}>
            스크롤로 확대/축소 · 드래그로 이동
          </div>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{
            width: '320px',
            flexShrink: 0,
            background: 'linear-gradient(135deg, #2d1a0e, #1f1108)',
            border: `1px solid ${continentColors[selected.continent]}66`,
            borderRadius: '16px',
            padding: '24px',
            alignSelf: 'flex-start',
            position: 'sticky',
            top: '80px',
          }}>
            <button
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute', top: '12px', right: '12px',
                background: 'none', border: 'none', color: '#a0816a',
                cursor: 'pointer', fontSize: '18px',
              }}
            >✕</button>

            <div style={{ fontSize: '36px', marginBottom: '6px' }}>{selected.flag}</div>
            <div style={{ fontSize: '12px', color: '#a0816a', marginBottom: '4px' }}>
              {selected.countryKo} · {selected.regionKo}
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#f5e6d3', margin: '0 0 12px' }}>
              {selected.nameKo}
            </h2>

            <div style={{
              display: 'inline-block',
              padding: '3px 8px',
              background: `${continentColors[selected.continent]}22`,
              color: continentColors[selected.continent],
              borderRadius: '4px',
              fontSize: '11px',
              marginBottom: '12px',
            }}>
              {selected.continent === 'africa' ? '아프리카' :
               selected.continent === 'americas' ? '아메리카' :
               selected.continent === 'asia' ? '아시아' : '오세아니아'}
            </div>

            <p style={{ fontSize: '13px', color: '#c0a08a', lineHeight: 1.6, marginBottom: '16px' }}>
              {selected.descriptionKo}
            </p>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#7a5c3f', marginBottom: '4px' }}>고도</div>
              <div style={{ fontSize: '14px', color: '#d4a574' }}>📍 {selected.altitude}</div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#7a5c3f', marginBottom: '6px' }}>풍미 노트</div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {selected.flavorNotesKo.map(note => (
                  <span key={note} style={{
                    padding: '3px 8px',
                    background: 'rgba(212,165,116,0.12)',
                    color: '#d4a574',
                    borderRadius: '4px',
                    fontSize: '11px',
                  }}>
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <FlavorChart
              acidity={selected.acidity}
              body={selected.body}
              sweetness={selected.sweetness}
              bitterness={selected.bitterness}
            />
          </div>
        )}

        {!selected && (
          <div style={{
            width: '320px',
            flexShrink: 0,
            display: 'grid',
            gap: '8px',
            alignContent: 'start',
          }}>
            {coffees.map(coffee => (
              <button
                key={coffee.id}
                onClick={() => setSelected(coffee)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  background: '#2d1a0e',
                  border: '1px solid #4a2f1a',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'border-color 0.2s',
                  width: '100%',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = continentColors[coffee.continent])}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#4a2f1a')}
              >
                <span style={{ fontSize: '20px' }}>{coffee.flag}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#f5e6d3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {coffee.nameKo}
                  </div>
                  <div style={{ fontSize: '11px', color: '#7a5c3f' }}>{coffee.countryKo}</div>
                </div>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: continentColors[coffee.continent], flexShrink: 0,
                }} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
