import React, { useState, useRef } from "react";
import "./App.css";

export default function App() {
  const [waiting, setWaiting] = useState(false);  
  const [signal, setSignal] = useState(false);   
  const [startTime, setStartTime] = useState(null);
  const [reactionTime, setReactionTime] = useState(null);
  const timeoutRef = useRef(null);

  function startGame() {
    setReactionTime(null);
    setSignal(false);
    setWaiting(true);

    // Random delay before showing signal (1–5 sec)
    const delay = Math.floor(Math.random() * 4000) + 1000;
    timeoutRef.current = setTimeout(() => {
      setSignal(true);
      setStartTime(Date.now()); // mark the time when signal appears
    }, delay);
  }

  function stopGame() {
    if (!signal) {
      setReactionTime("Too soon! Wait for the color change ⏳");
      clearTimeout(timeoutRef.current);
      setWaiting(false);
      return;
    }
    const endTime = Date.now();
    setReactionTime(((endTime - startTime) / 1000).toFixed(3) + " seconds");
    setWaiting(false);
    //setSignal(false);
  }

  function resetGame() {
    clearTimeout(timeoutRef.current);
    setWaiting(false);
    setSignal(false);
    setReactionTime(null);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Reaction Speed Test</h1>
      <div
        style={{
          width: "650px",
          height: "400px",
          margin: "20px auto",
          backgroundColor: signal ? "limegreen" : "crimson",
          transition: "background-color 0.2s ease",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontSize: "20px",
          borderRadius: "10px",
        }}
      >
        {signal
          ? "CLICK STOP NOW!"
          : waiting
          ? "Wait for green..."
          : "Click Start to begin"}
      </div>
      <button onClick={startGame} style={{ margin: 10 }}>
        Start
      </button>
      <button onClick={stopGame} style={{ margin: 10 }}>
        Stop
      </button>
      <button onClick={resetGame} style={{ margin: 10 }}>
        Reset
      </button>
     <div style={{fontSize:"20px", fontWeight:800}}>⏱ Reaction Time: {reactionTime}</div> 
    </div>
  );
}
