/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import Button from "./components/Button";
import Alert from "./components/Alert";

export default function App() {
  return (
    <div
      css={css`
        height: 100vh;               
        display: flex;
        flex-direction: column;               
        justify-content: center;     
        align-items: center;         
        gap: 20px;                  
        margin: 0;                  
        padding: 0;                 
      `}
    >
      <Button type="primary">Primary Button</Button>
      <Button type="secondary">Secondary Button</Button>
      <Button type="error">Error</Button>
      <Button type="success">Success</Button>

      <Alert type="error" message="This is an error alert" />
      <Alert type="warning" message="This is a warning alert" />
      <Alert type="info" message="This is an info alert" />
      <Alert type="success" message="This is an success info alert" />

    </div>
  );
}
