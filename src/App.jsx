import { useState } from 'react';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './index.css';

export default function App() {
 const [percentage, setPercentage] = useState('');

  const handleSubmit = async () => {
    const value = Number(percentage);

    if (percentage === '' || isNaN(value)) {
      alert('숫자를 입력해주세요!');
      setPercentage('');
      return;
    }

    if (value < 0 || value > 100) {
      alert('0 이상 100 이하의 숫자만 입력 가능합니다.');
      setPercentage('');
      return;
    }

    try {
      await addDoc(collection(db, 'guesses'), {
        percentage: value,
        timestamp: serverTimestamp(),
      });

      const prev = JSON.parse(localStorage.getItem('answers')) || [];
      prev.push(value);
      localStorage.setItem('answers', JSON.stringify(prev));

      window.location.href = '/result';
    } catch (err) {
      console.error('Firestore 저장 실패:', err);
      alert('데이터 저장 중 오류가 발생했습니다.');
    }
  };

  return (
    <main className="main">
      <div className="card">
        <h1 className="title">
          올해 임금 인상률은<br className="mobile-break" />
          얼마일까요?
        </h1>

        <div className="input-group">
          <input
            type="number"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value)}
            placeholder="예: 2.5"
            className="input"
          />
          <span className="unit">%</span>
        </div>

        <button onClick={handleSubmit} className="button">
          정답 제출하기
        </button>
      </div>
    </main>
  );
}
