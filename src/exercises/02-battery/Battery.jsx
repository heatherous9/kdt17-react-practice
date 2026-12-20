import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  // State 및 Ref 선언
  const [level, setLevel] = useState(40);
  const chargeCount = useRef(0);
  const lastBeforeCharge = useRef(null);
  const [showRecord, setShowRecord] = useState(false); //기록 영역

  const filled = level / 10;

  let color;
  let message;

  if (level === 0) {
    color = "red";
    message = "배터리가 방전되었습니다.";
  } else if (level <= 20) {
    color = "red";
    message = "배터리가 부족합니다.";
  } else if (level <= 50) {
    color = "yellow";
    message = "배터리 충전이 필요합니다.";
  } else if (level <= 90) {
    color = "green";
    message = "배터리 사용 가능";
  } else {
    color = "green";
    message = "충전이 완료되었습니다!";
  }

  // 이벤트 핸들러 작성

  const handleCharge = () => {
    lastBeforeCharge.current = level;
    setLevel(level + 10);
    chargeCount.current += 1;
  };
  const handleUse = () => {
    setLevel(level - 10);
  };
  const handlehistory = () => {
    setShowRecord(!showRecord);
  };
  const handleReset = () => {
    setLevel(40);
    chargeCount.current = 0;
    setShowRecord(false);
    lastBeforeCharge.current = null;
  };

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{level} </strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${color}`}>
                {Array.from({ length: 10 }).map((_, index) => (
                  <span
                    key={index}
                    className={index < filled ? "cell active" : "cell"}
                  ></span>
                ))}
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p className={`battery-message ${color}`} aria-live="polite">
            {message}
          </p>
        </section>
        <div className="battery-actions">
          <button
            type="button"
            className="btn-use"
            onClick={handleUse}
            disabled={level === 0}
          >
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button
            type="button"
            className="btn-charge"
            onClick={handleCharge}
            disabled={level === 100}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={handlehistory}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>

        {/* 추가 미션 3. 아래 버튼의 주석을 풀고 전원이 켜지면 aria-pressed를 true로 바꿔 주세요. */}
        {/*
        <button type="button" className="power" aria-pressed="false">
          전원 켜기
        </button>
        */}

        {/* 추가 미션 1, 2. 충전 기록 확인을 눌렀을 때만 아래 영역을 보여 주세요. */}

        {/* 미션 1은 p, 미션 2는 ol을 사용합니다. 예시 값은 실제 기록으로 바꿔 주세요. */}
        {showRecord && (
          <section className="record">
            <strong>누적 충전 {chargeCount.current}회</strong>

            {lastBeforeCharge.current !== null && (
              <p>마지막 충전 직전 {lastBeforeCharge.current}%</p>
            )}
          </section>
        )}
      </div>
    </main>
  );
}

export default Battery;
