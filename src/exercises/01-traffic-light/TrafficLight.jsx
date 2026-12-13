import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [trafficlight, setTrafficlight] = useState("red");
  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };
  function changeLight() {
    if (trafficlight === "red") {
      setTrafficlight("yellow");
    } else if (trafficlight === "yellow") {
      setTrafficlight("green");
    } else if (trafficlight === "green") {
      setTrafficlight("red");
    }
  }

  function TrafficReset() {
    setTrafficlight("red");
  }

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>
      <div className="traffic-light">
        <div
          className={`light red ${trafficlight === "red" ? "active" : ""}`}
        ></div>
        <div
          className={`light yellow ${trafficlight === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${trafficlight === "green" ? "active" : ""}`}
        ></div>
      </div>
      <p className={`message text-${trafficlight}`}>{messages[trafficlight]}</p>

      <div className="actions">
        <button type="button" onClick={changeLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={TrafficReset}>
          초기화
        </button>
      </div>
    </main>
  );
}
export default TrafficLight;
