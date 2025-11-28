import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import Test from "./Test";
import Form from "./Form";
import LoanForm from "./LoanForm";

function App() {
  const [name, setName] = useState("Rohit");
  console.log("Rendering on: ", name);
  let x = "Ford";
  return (
    <div className="App">
      {/*<Test color={"Red"} model={x} year={1995} />*/}
      {/* <Form color={"Red"} model={x} year={1995} />*/}
      {/*<header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <button onClick={() => setName("Nader")}>Click Me</button>
        <h1>
          Mutating the State without using it in the JSX and Still Rerendering
        </h1>
      </header>*/}
      <LoanForm />
    </div>
  );
}

export default App;
