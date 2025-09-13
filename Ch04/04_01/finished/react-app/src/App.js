
import './App.css';
import { useState, useEffect, useReducer } from 'react';


const [name, age] = ["prem", 40];
console.log(name);
console.log(age);

function App({ library }) {

  const [compName, getSomething] = useState("happy");
  const [checked, setChecked] = useReducer(checked => !checked,false);

  useEffect(
    () => {
      console.log(`useEffect ${compName}`);
    }, [compName]
  );

  // console.log(what);

  return (
    <div className='App'><h1>hello from {compName}</h1>
      <button onClick={() => getSomething("sad")}> sad</button>
      <button onClick={() => getSomething("excited")}> excited</button>
      <input type='checkbox' value={checked} 
      onChange={setChecked} /> 
      <label>{checked ? "checked" : "not"}</label>
    </div>
  );
}

export default App;
