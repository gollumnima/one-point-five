import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";
import "./index.css";

export default function Result() {
  const [guesses, setGuesses] = useState([]);
  const [myGuess, setMyGuess] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const q = query(collection(db, "guesses"), orderBy("timestamp", "asc"));
      const snapshot = await getDocs(q);
      const allGuesses = snapshot.docs.map((doc) => doc.data().percentage);

      const localGuesses = JSON.parse(localStorage.getItem("answers")) || [];
      const lastGuess = localGuesses.slice(-1)[0];

      setGuesses(allGuesses);
      setMyGuess(lastGuess);
    };

    fetchData();
  }, []);

  const sorted = [...guesses].sort(
    (a, b) => Math.abs(a - 1.5) - Math.abs(b - 1.5)
  ); // 정답 1.5%
  const myRank = sorted.findIndex((val) => val === myGuess) + 1;

  return (
    <main className="main">
      <div className="card">
        <h1 className="title">🎯 결과 페이지</h1>

        {myGuess !== null && (
          <>
            <p className="result-line">
              당신의 추측: <strong>{myGuess}%</strong>
            </p>
            <p className="result-line">
              실제 정답: <strong>1.5%</strong>
            </p>
            <p className="result-line">
              📈 정답과 가까운 순위:{" "}
              <strong className="highlight">{myRank}위</strong>
            </p>
          </>
        )}

        <h2 className="subtitle">📋 전체 순위</h2>
        <ol className="ranking">
          {sorted.map((val, i) => (
            <li key={i}>
              {val}%{" "}
              {val === myGuess && <strong className="highlight">← 당신</strong>}
            </li>
          ))}
        </ol>
      </div>
      <a href="/" className="back-button">
        처음으로
      </a>
    </main>
  );
}
