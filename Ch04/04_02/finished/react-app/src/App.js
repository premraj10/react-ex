import "./App.css";
import { useState,useEffect } from "react";

function App(props) {
  const [city1, city2] = ["New York", "San Francisco", "Tokyo"];
  console.log(city1);
  console.log(city2);
  const [emotion, setEmotion] = useState("happy");
  const [secondary, setSecondary] = useState("tired");

  useEffect(() => {
    console.log(`The current emotion is ${emotion}`);
  }, [emotion, secondary]);

  useEffect(() => {
    console.log(`The current secondary emotion is ${secondary}`);
  }, [secondary]);

  return (
    <div className="App">
      <h1>Hello from {props.library} {props.list.join(", ")}</h1>
      <h1 >Current emotion is {emotion}</h1>
      <button onClick={() => setEmotion("sad")}>
        Sad
      </button>
      {console.log("prem emotion", emotion)}
      <button
        onClick={() => setEmotion("excited")}
      >
        Excited
      </button>
      <h1>Current secondary emotion is {secondary}</h1>
      <button
        onClick={() => setSecondary("tired")}
      >
        Tired
      </button>
      <button
        onClick={() => setSecondary("sleepy")}
      >
        Sleepy
      </button>
    </div>
  );
}

export default App;
