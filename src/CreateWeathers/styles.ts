import styled from "@emotion/styled";
export const FormStyle = styled.form`
 display: flex;
 justify-content: center;
 flex-direction: column;
 gap: 80px;
 width: 100%;

 @media (max-width: 768px) {
     gap: 35px;
     }
`;
export const WrapperSun = styled.div`
  display: flex;
  gap: 50px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 600px) {
      gap: 20px;
      }
`;
export const ImgSin = styled.img`
  width: 70px;

  @media (max-width: 600px) {
      width: 50px;
      }
`;

export const SunDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
`;
export const OutputP = styled.p`
  font-size: 25px;
  margin: 0;

  @media (max-width: 600px) {
      font-size: 18px;
      }
`;
export const DataUotputDiv = styled.div`
  display: flex;
  gap: 100px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
      gap: 25px;
      }
  
`;
export const DataCityDiv = styled.div`
  display: flex;
  gap: 25px;
  flex-direction: column;
  text-align: center;
  
`;

export const TitelData = styled.div`
 font-size: 20px;

 @media (max-width: 600px) {
     font-size: 16px;
   }
`;

export const InputContainer = styled.div`
display: flex;
gap: 14px;
justify-content: center;
align-items: center;
width: 100%;
max-width: 709px;

@media (max-width: 600px) {
    flex-direction: column;
    gap: 12px;
  }
`;

export const ButtonStyle = styled.div`
display: flex;
width: 146px;

@media (max-width: 600px) {
    width: 100%;
  }
`;

export const OutputDiv = styled.div`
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
      gap: 25px;
    }
`;

export const DivWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 40px;

   @media (max-width: 600px) {
      flex-direction: column;
      gap: 15px;
      text-align: center;
    }
`;

export const CityName = styled.p`
  font-size: 20px;
  font-weight: 700;
  margin: 0;
`; 

export const CelsiusTeitel = styled.p`
  font-size: 57px;
  font-weight: 500;
  margin: 0;

  @media (max-width: 600px) {
      font-size: 44px;
    }
`;

export const CityCelsiusWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const GetImg = styled.img`
  width: 150px;
  height: 100px;
  object-fit: contain;
`;

export const ImgWapper = styled.div`
  width: auto;
  max-width: 290px;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  width: 100%;
  gap: 95px;
  align-items: center;
  justify-content: center;

   @media (max-width: 600px) {
      flex-direction: column;
      gap: 12px;
    }
`;

export const Button = styled.button`

`

export const WidthButton = styled.div`
  width: 155px;

  @media (max-width: 600px) {
      width: 100%;
    }
`;
