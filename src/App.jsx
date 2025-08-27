import styled from "styled-components";
import "./App.css";
import { useState } from "react";
import Gamestart from "./components/gamestart";
import Page from "./components/page";
function App() {
  const [totoogle, settoogle] = useState(false);

  const tooglegameplay = () => {
    settoogle((prev) => !prev);
  };

  return <>{totoogle ? <Page /> : <Gamestart toogle={tooglegameplay} />}</>;
}
export default App;
