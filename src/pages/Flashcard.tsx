import { useState } from 'react';
import { coffees, type Coffee } from '../data/coffees';
import FlavorChart from '../components/FlavorChart';

export default function Flashcard() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<string>>(new Set());
  const [unknown, setUnknown] = useState<Set<string>>(new Set());
  const [deck, setDeck] = useState<Coffee[]>([...coffees]);
  const [finished, setFinished] = useState(false);

  const card = deck[current];

  function handleFlip() {
    setFlipped(f => !f);
  }

  function handleKnow(knew: boolean) {
    if (knew) {
      setKnown(prev => new Set(prev).add(card.id));
    } else {
      setUnknown(prev => new Set(prev).add(card.id));
    }

    setFlipped(false);

    if (current + 1 >= deck.length) {
      setFinished(true);
    } else {
      setCurrent(prev => prev + 1);
    }
  }

  function handleRestart(onlyUnknown = false) {
    const newDeck = onlyUnknown
      ? coffees.filter(c => unknown.has(c.id))
      : [...coffees].sort(() => Math.random() - 0.5);

    setDeck(newDeck.length > 0 ? newDeck : [...coffees].sort(() => Math.random() - 0.5));
    setCurrent(0);
    setFlipped(false);
    setKnown(new Set());
    setUnknown(new Set());
    setFinished(false);
  }

  if (finished) {
    return (
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>📚</div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#f5e6d3', marginBottom: '8px' }}>
          학습 완료!
        </h1>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginBottom: '32px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#7a9a6a' }}>{known.size}</div>
            <div style={{ fontSize: '13px', color: '#a0816a' }}>알고 있음 ✓</div>
          </div>
          <div style={{ fontSize: '24px', color: '#4a2f1a', alignSelf: 'center' }}>|</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#c4714a' }}>{unknown.size}</div>
            <div style={{ fontSize: '13px', color: '#a0816a' }}>복습 필요 ✗</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {unknown.size > 0 && (
            <button
              onClick={() => handleRestart(true)}
              style={{
                padding: '14px 24px',
                background: 'linear-gradient(135deg, #c4714a, #e8a83e)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              틀린 것만 다시 ({unknown.size}개)
            </button>
          )}
          <button
            onClick={() => handleRestart(false)}
            style={{
              padding: '14px 24px',
              background: '#2d1a0e',
              color: '#d4a574',
              border: '1px solid #4a2f1a',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            전체 다시 학습
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#f5e6d3' }}>📚 플래시카드</h1>
        <div style={{ display: 'flex', gap: '16px', fontSize: '14px' }}>
          <span style={{ color: '#7a9a6a' }}>✓ {known.size}</span>
          <span style={{ color: '#c4714a' }}>✗ {unknown.size}</span>
        </div>
      </div>
      <p style={{ color: '#a0816a', marginBottom: '24px', fontSize: '14px' }}>
        {current + 1} / {deck.length} — 카드를 클릭하면 뒤집힙니다
      </p>

      {/* Progress bar */}
      <div style={{ height: '4px', background: '#2d1a0e', borderRadius: '2px', marginBottom: '32px' }}>
        <div style={{
          height: '100%',
          width: `${((current) / deck.length) * 100}%`,
          background: 'linear-gradient(90deg, #c4714a, #e8a83e)',
          borderRadius: '2px',
          transition: 'width 0.4s',
        }} />
      </div>

      {/* Card */}
      <div
        onClick={handleFlip}
        style={{
          perspective: '1000px',
          cursor: 'pointer',
          marginBottom: '24px',
          height: flipped ? 'auto' : '300px',
          minHeight: '300px',
        }}
      >
        <div style={{
          position: 'relative',
          width: '100%',
          minHeight: '300px',
          transition: 'transform 0.6s',
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)',
        }}>
          {/* Front */}
          <div style={{
            position: flipped ? 'absolute' : 'relative',
            top: 0, left: 0, right: 0,
            backfaceVisibility: 'hidden',
            background: 'linear-gradient(135deg, #2d1a0e, #1f1108)',
            border: '1px solid #4a2f1a',
            borderRadius: '20px',
            padding: '48px 32px',
            textAlign: 'center',
            minHeight: '300px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{ fontSize: '56px', marginBottom: '16px' }}>{card.flag}</div>
            <div style={{ fontSize: '13px', color: '#7a5c3f', marginBottom: '8px' }}>{card.countryKo}</div>
            <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#f5e6d3', margin: '0 0 8px' }}>
              {card.nameKo}
            </h2>
            <p style={{ fontSize: '15px', color: '#a0816a' }}>{card.name}</p>
            <div style={{ marginTop: '24px', fontSize: '13px', color: '#4a2f1a' }}>
              클릭하여 뒤집기 👆
            </div>
          </div>

          {/* Back */}
          <div style={{
            position: flipped ? 'relative' : 'absolute',
            top: 0, left: 0, right: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(135deg, #3d2510, #2d1a0e)',
            border: '1px solid #7a5c3f',
            borderRadius: '20px',
            padding: '28px 32px',
            minHeight: '300px',
          }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '16px' }}>
              <span style={{ fontSize: '32px' }}>{card.flag}</span>
              <div>
                <div style={{ fontSize: '11px', color: '#7a5c3f' }}>{card.countryKo} · {card.regionKo}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#f5e6d3', margin: '2px 0' }}>
                  {card.nameKo}
                </h3>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#c0a08a', lineHeight: 1.6, marginBottom: '16px' }}>
              {card.descriptionKo}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
              {[
                { label: '고도', value: card.altitude },
                { label: '가공', value: card.processKo },
                { label: '로스팅', value: card.roastKo },
                { label: '등급', value: card.grade || '—' },
              ].map(item => (
                <div key={item.label} style={{
                  background: '#1a0f0a',
                  borderRadius: '8px',
                  padding: '8px 10px',
                }}>
                  <div style={{ fontSize: '10px', color: '#7a5c3f' }}>{item.label}</div>
                  <div style={{ fontSize: '12px', color: '#d4a574', fontWeight: 600 }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {card.flavorNotesKo.map(note => (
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

            <FlavorChart
              acidity={card.acidity}
              body={card.body}
              sweetness={card.sweetness}
              bitterness={card.bitterness}
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      {flipped && (
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => handleKnow(false)}
            style={{
              flex: 1,
              padding: '16px',
              background: 'rgba(196,113,74,0.15)',
              border: '1px solid rgba(196,113,74,0.5)',
              borderRadius: '12px',
              color: '#c4714a',
              fontSize: '16px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ✗ 모르겠음
          </button>
          <button
            onClick={() => handleKnow(true)}
            style={{
              flex: 1,
              padding: '16px',
              background: 'rgba(122,154,106,0.15)',
              border: '1px solid rgba(122,154,106,0.5)',
              borderRadius: '12px',
              color: '#7a9a6a',
              fontSize: '16px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ✓ 알고 있음
          </button>
        </div>
      )}

      {!flipped && (
        <button
          onClick={handleFlip}
          style={{
            width: '100%',
            padding: '16px',
            background: '#2d1a0e',
            border: '1px solid #4a2f1a',
            borderRadius: '12px',
            color: '#a0816a',
            fontSize: '15px',
            cursor: 'pointer',
          }}
        >
          카드 뒤집기 →
        </button>
      )}
    </div>
  );
}
