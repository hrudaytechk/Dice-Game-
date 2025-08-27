import styled from "styled-components";

const Numberselect = ( {numselect, setnumselect,errors}) => {
  const numberarr = [1, 2, 3, 4, 5, 6];

  return (
    <Selectcontainer>
        <p className="error" > {errors}</p>
      <div className="flex">
        {numberarr.map((values, i) => (
          <Box
            isSelected={values === numselect}
            key={i}
            onClick={() => {
              setnumselect(values);
            }}
          >
            {values}
          </Box>
        ))}
      </div>
      <p> select numbers</p>
    </Selectcontainer>
  );
};

export default Numberselect;
const Selectcontainer = styled.div`
  .flex {
    display: flex;
    align-items: center;
    gap: 24px;
  }
  display: flex;
  flex-direction: column;
  align-items: end;
 .error{
  color: red;
 }

`;
const Box = styled.div`
  width: 72px;
  height: 72px;
  border: 1px solid black;
  display: grid;
  align-items: center;
  place-items: center;
  background-color: ${(props) => (props.isSelected ? "black" : "white")};
  color: ${(props) => (!props.isSelected ? "black" : "white")};
`;
