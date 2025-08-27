import React from "react";
import styled from "styled-components";
import { Button } from "./styles/styles";
function Gamestart(props) {
  return (
    <Container>
      <div>
        <img src="./src/assets/dicelogo.png" alt="Hi0" srcset="" />
      </div>
      <div className="content">
        <h1> DICE GAME </h1>
        <Button onClick={props.toogle}> Play Now </Button>
      </div>
    </Container>
  );
}

export default Gamestart;

const Container = styled.div`
  max-width: 1182px;
  display: flex;
  margin: 0 auto;
  height: 100vh;
  align-items: center;
  justify-content: space-between;
  img {
    width: 649px;
    height: 522px;
  }
  .content {
    h1 {
      font-size: 96px;
      white-space: nowrap;
    }
  }
`;
