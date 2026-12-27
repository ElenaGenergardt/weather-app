import styled from "@emotion/styled"


export  const OutputWeathersWrapper = styled.div`
   display: flex;
   flex-direction: column;
   gap: 40px;
   width: 100%;
   max-width: 709px;
   box-sizing: border-box;

   @media (max-width: 768px) {
       gap: 20px;
       }

`;

export const WeatherCard = styled.div`
  width: 100%;
  max-width: 709px;
  min-height: 220px;
  display: flex;
  background: linear-gradient(to right, rgba(47, 72, 111, 0.5), rgba(11, 27, 52, 0.5));
  backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 27px 36px;
  gap: 42px;
  color: white;
  align-items: center;
  flex-direction: column;
  box-sizing: border-box;

  @media (max-width: 768px) {
      padding: 20px 16px;
      gap: 24px;
      min-height: auto;
      }
`

export const WrapperButtonDeleteAll = styled.div`
width: 100%;
`