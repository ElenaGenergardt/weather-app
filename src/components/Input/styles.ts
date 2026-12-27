import styled from "@emotion/styled"

interface InputComponentProps {
  $error?: string | undefined
}

const generateInputBorder = (
  error: string | undefined,
  disabled: boolean | undefined,
) => {
  if (disabled) {
    return "#acacacff"
  } else {
    if (!!error) {
      return "#ff6868ff"
    } else {
      return "#3f3f3f"
    }
  }
}

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 550px;
`

export const InputLabel = styled.label`
  font-size: 16px;
  color: hsl(0, 0%, 44%);
`

export const InputComponent = styled.input<InputComponentProps>`
  background-color: #ffffff28;
  backdrop-filter: blur(16px);
  height: 48px;
  width: 100%;
  box-sizing: border-box;
  padding: 12px, 22px;
  font-size: 18px;
  color: #fff;
  outline: none;

  ${({ disabled, $error }) => generateInputBorder($error, disabled)};
  border: 1px solid #fff;
  border-radius: 40px;
  padding: 22px;
  outline: none;

  &::placeholder {
    color: #ffffff;
    font-size: 16px;
  }

@media (max-width: 600px) {
    height: 44px;
    padding: 10px 18px;
    font-size: 16px;
  }
`

export const ErrorText = styled.div`
  height: 18px;
  font-size: 16px;
  color: #ff6868ff;
`
