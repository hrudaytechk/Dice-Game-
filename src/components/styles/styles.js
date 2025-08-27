import styled from "styled-components"

export  const Button = styled.button`
  min-width: 220px;
  height: 44px;
  background: #000000;
  color: white;
  border-radius: 5px;
  border: none;
  font-size: 16px;
  padding: 10px 18px;
  cursor: pointer;
  transition: 0.3 background ease-in;
  &:hover {
    background-color: white;
    border: 1px solid black;
    color: #000000;
    transition: 0.3 background ease-in;
  }
`;