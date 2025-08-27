import React, { useState } from 'react'
import styled from 'styled-components'

function Totalscore({score,setscore}) {


    return (
    <>
    <Scorecontainer>
<div className='scoreboard'>

<h1>
        {score}
    </h1>
</div>
    <div>
<p>
        Total score
    </p>
    </div>
    
    
    </Scorecontainer>
        </>
  )}
export default Totalscore;
const Scorecontainer=styled.div`
    display: flex   ;
    max-width: 200px;
    align-items: center;
    flex-direction: column;
width: 125px;
height: 151px;
font-family: 'Courier New', Courier, monospace;


.scoreboard{

h1{
    font-size: 75px;
    
}    
justify-content: center;
align-items: center;
}
`

