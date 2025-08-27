import React from "react";
import Totalscore from "./Totalscore";
import Numberselect from "./numberselect";
import styled from "styled-components";
import Rolldice from "./rolldice";
import { useState } from "react";
import { Button } from "./styles/styles";
import Rules from "./text";
function Page() {
  const [numselect, setnumselect] = useState();
  const [score, setscore] = useState(0);
  const [currentdice, setdice] = useState(1);
  const [errors, seterror] = useState("");
  const [rules, setrules] = useState(false);
  const generaterandomnum = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };
  const rollingdice = () => {
    if (!numselect) {
      seterror("You have not selected any number ");
      return;
    }
    seterror("");

    const randomnumber = generaterandomnum(1, 7);

    setdice((prev) => randomnumber);
    if (numselect === randomnumber) {
      setscore((prev) => prev + randomnumber);
    } else {
      setscore((prev) => prev - 2);
    }
    setnumselect(undefined);
  };
  const reset = () => {
    setscore(0);
  };

  return (
    <>
      <Maincontainer>
        <div className="topsection">
          <Totalscore score={score} setscore={setscore}></Totalscore>
          <Numberselect
            numselect={numselect}
            setnumselect={setnumselect}
            errors={errors}
          />
        </div>
        <Rolldice
          currentdice={currentdice}
          setdice={setdice}
          rollingdice={rollingdice}
        ></Rolldice>
        <div className="Btns">
          <Button onClick={reset}> Reset Score</Button>
          <Button onClick={() => setrules((prev) => !prev)}>
            {" "}
            {rules ? "Hide" : "Show"} Rules
          </Button>
        </div>

        {rules && <Rules />}
      </Maincontainer>
    </>
  );
}

export default Page;

const Maincontainer = styled.main`
  .topsection {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 64px;
    justify-content: center;
  
  }
  .topsection {
    display: flex;
    align-items: center;
    justify-content: space-around;
  }
  .Btns {
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 24px;
  }
  justify-content: center;
`;
