import { useState } from 'react';
import { quizQuestions } from '../data/coffees';
import { Link } from 'react-router-dom';

type QuizState = 'intro' | 'playing' | 'result';

export default function Quiz() {
  const [state, setState] = useState<QuizState>('intro');
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const question = quizQuestions[current];
  const score = answers.filter(Boolean).length;

  function handleSelect(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    setAnswers(prev => [...prev, idx === question.answer]);
  }

  function handleNext() {
    if (current + 1 >= quizQuestions.length) {
      setState('result');
    } else {
      setCurrent(prev => prev + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  }

  function handleRestart() {
    setState('intro');
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setShowExplanation(false);
  }

  const getScoreMessage = () => {
    if (score >= 9) return { msg: '커피 마스터! 🏆', color: '#e8a83e' };
    if (score >= 7) return { msg: '커피 전문가! ☕', color: '#d4a574' };
    if (score >= 5) return { msg: '커피 애호가! 🌿', color: '#7a9a6a' };
    return { msg: '커피 입문자! 📚', color: '#6a7a9a' };
  };

  if (state === 'intro') {
    return (
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '64px', marginBottom: '24px' }}>🧠</div>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#f5e6d3', marginBottom: '16px' }}>
          커피 지식 퀴즈
        </h1>
        <p style={{ color: '#a0816a', lineHeight: 1.7, marginBottom: '32px' }}>
          세계 유명 커피에 대한 {quizQuestions.length}개의 문제를 풀어보세요.<br />
          각 문제는 커피의 역사, 산지, 특징에 관한 내용입니다.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '32px',
        }}>
          {[
            { icon: '❓', label: '문제 수', value: `${quizQuestions.length}개` },
            { icon: '⏱️', label: '제한 시간', value: '없음' },
            { icon: '📝', label: '유형', value: '4지선다' },
            { icon: '💡', label: '해설', value: '즉시 제공' },
          ].map(item => (
            <div key={item.label} style={{
              background: '#2d1a0e',
              border: '1px solid #4a2f1a',
              borderRadius: '12px',
              padding: '16px',
            }}>
              <div style={{ fontSize: '24px', marginBottom: '4px' }}>{item.icon}</div>
              <div style={{ fontSize: '11px', color: '#7a5c3f' }}>{item.label}</div>
              <div style={{ fontSize: '16px', fontWeight: 600, color: '#d4a574' }}>{item.value}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => setState('playing')}
          style={{
            padding: '16px 40px',
            background: 'linear-gradient(135deg, #c4714a, #e8a83e)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            fontSize: '18px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          퀴즈 시작하기 →
        </button>
      </div>
    );
  }

  if (state === 'result') {
    const { msg, color } = getScoreMessage();
    return (
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>
          {score >= 7 ? '🏆' : score >= 5 ? '☕' : '📚'}
        </div>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color, marginBottom: '8px' }}>
          {msg}
        </h1>
        <p style={{ color: '#a0816a', fontSize: '20px', marginBottom: '32px' }}>
          {quizQuestions.length}문제 중 <span style={{ color: '#d4a574', fontWeight: 700, fontSize: '28px' }}>{score}</span>개 정답
        </p>

        <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginBottom: '40px' }}>
          {answers.map((correct, i) => (
            <div key={i} style={{
              width: '32px', height: '32px',
              borderRadius: '50%',
              background: correct ? '#7a9a6a' : '#c4714a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', color: '#fff', fontWeight: 700,
            }}>
              {i + 1}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleRestart}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #c4714a, #e8a83e)',
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            다시 도전하기
          </button>
          <Link to="/browse" style={{
            padding: '14px 28px',
            background: '#2d1a0e',
            color: '#d4a574',
            border: '1px solid #4a2f1a',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 600,
            textDecoration: 'none',
          }}>
            커피 탐색하기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <span style={{ fontSize: '14px', color: '#a0816a' }}>
          {current + 1} / {quizQuestions.length}
        </span>
        <div style={{ flex: 1, height: '6px', background: '#2d1a0e', borderRadius: '3px' }}>
          <div style={{
            height: '100%',
            width: `${((current + 1) / quizQuestions.length) * 100}%`,
            background: 'linear-gradient(90deg, #c4714a, #e8a83e)',
            borderRadius: '3px',
            transition: 'width 0.4s',
          }} />
        </div>
        <span style={{ fontSize: '14px', color: '#e8a83e', fontWeight: 600 }}>
          {answers.filter(Boolean).length}점
        </span>
      </div>

      {/* Question */}
      <div style={{
        background: 'linear-gradient(135deg, #2d1a0e, #1f1108)',
        border: '1px solid #4a2f1a',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '16px',
      }}>
        <div style={{ fontSize: '12px', color: '#7a5c3f', marginBottom: '12px' }}>
          문제 {current + 1}
        </div>
        <p style={{ fontSize: '20px', fontWeight: 600, color: '#f5e6d3', lineHeight: 1.5, margin: 0 }}>
          {question.question}
        </p>
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        {question.options.map((option, idx) => {
          let bg = '#2d1a0e';
          let border = '#4a2f1a';
          let color = '#c0a08a';
          let icon = null;

          if (selected !== null) {
            if (idx === question.answer) {
              bg = 'rgba(122, 154, 106, 0.15)';
              border = '#7a9a6a';
              color = '#7a9a6a';
              icon = '✓';
            } else if (idx === selected && idx !== question.answer) {
              bg = 'rgba(196, 113, 74, 0.15)';
              border = '#c4714a';
              color = '#c4714a';
              icon = '✗';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={selected !== null}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                background: bg,
                border: `1px solid ${border}`,
                borderRadius: '12px',
                color,
                fontSize: '16px',
                cursor: selected !== null ? 'default' : 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s',
                width: '100%',
              }}
            >
              <span style={{
                width: '28px', height: '28px',
                border: `1px solid ${border}`,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', flexShrink: 0,
                color: border,
              }}>
                {icon || String.fromCharCode(65 + idx)}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div style={{
          background: selected === question.answer
            ? 'rgba(122,154,106,0.1)' : 'rgba(196,113,74,0.1)',
          border: `1px solid ${selected === question.answer ? '#7a9a6a' : '#c4714a'}44`,
          borderRadius: '12px',
          padding: '16px 20px',
          marginBottom: '16px',
        }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: selected === question.answer ? '#7a9a6a' : '#c4714a', marginBottom: '6px' }}>
            {selected === question.answer ? '✓ 정답입니다!' : '✗ 틀렸습니다'}
          </div>
          <p style={{ fontSize: '14px', color: '#c0a08a', lineHeight: 1.6, margin: 0 }}>
            {question.explanation}
          </p>
        </div>
      )}

      {showExplanation && (
        <button
          onClick={handleNext}
          style={{
            width: '100%',
            padding: '16px',
            background: 'linear-gradient(135deg, #c4714a, #e8a83e)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {current + 1 >= quizQuestions.length ? '결과 보기 →' : '다음 문제 →'}
        </button>
      )}
    </div>
  );
}
