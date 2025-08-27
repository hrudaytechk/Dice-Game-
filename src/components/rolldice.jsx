import React, { useState } from 'react'
import styled from 'styled-components'


function Rolldice({currentdice ,setdice,rollingdice}) {
 
  return (

    <Dicecontainer onClick={rollingdice}>

    <div className='diceimg'>

      <img src={`/src/assets/diceimg/dice_${currentdice}.png `} alt="" />
          <p> Click on the dice to roll </p>
    </div>
    </Dicecontainer>
  )

}
export default Rolldice
const Dicecontainer=styled.div`
  display: flex;
  justify-content: center;
  .diceimg{
    display:flex;
    align-items: center ;
    flex-direction: column  ;
    padding: 30px;
  }
  `