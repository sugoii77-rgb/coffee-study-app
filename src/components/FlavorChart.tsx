interface Props {
  acidity: number;
  body: number;
  sweetness: number;
  bitterness: number;
}

export default function FlavorChart({ acidity, body, sweetness, bitterness }: Props) {
  const metrics = [
    { label: '산미', value: acidity, color: '#e8a83e' },
    { label: '바디', value: body, color: '#c4714a' },
    { label: '달콤함', value: sweetness, color: '#d4a574' },
    { label: '쓴맛', value: bitterness, color: '#7a5c3f' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {metrics.map(m => (
        <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '48px', fontSize: '12px', color: '#a0816a', textAlign: 'right', flexShrink: 0 }}>
            {m.label}
          </span>
          <div style={{
            flex: 1,
            height: '8px',
            background: '#2d1a0e',
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${(m.value / 5) * 100}%`,
              height: '100%',
              background: m.color,
              borderRadius: '4px',
              transition: 'width 0.6s ease',
            }} />
          </div>
          <span style={{ width: '16px', fontSize: '12px', color: '#d4a574', textAlign: 'left', flexShrink: 0 }}>
            {m.value}
          </span>
        </div>
      ))}
    </div>
  );
}
