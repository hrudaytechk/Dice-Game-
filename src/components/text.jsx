import React from 'react'
import styled from 'styled-components'

function Rules() {
  return (
    <RulesContainer>
<h1>How to play dice game</h1>

<div className='text'>


    <p>Select any Number </p>
    <p> Click On Dice Image </p>
    <p>after click on  dice  if selected number is equal to dice number you will get same point as dice </p>
    <p>if you get wrong guess then  2 point will be dedcuted </p>

</div>
    </RulesContainer>
  )
}
 
export default Rules 
const RulesContainer = styled.div`
 background-color    : #FBF1F1;
 max-width: 800px;
 border-radius: 10px;
 height: 208px;
 padding: 20px;
 font-size: 16px;
 margin: 0 auto;
 margin-top:40px;

 h1{
    font-size: 24px;
    
 }

 .text{
    margin-top: 24px;
 }
`
    


 