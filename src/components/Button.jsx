/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

export default function Button({ children, type = "primary" }) {
  const baseStyle = css`
    width: 172px;
    height: 50px;
    cursor: pointer;
    display: block;
    color: white;
    border-radius: 8px;
    border: none;
   
  `;

  const styles = {
    primary: css`
      background-color: #074EE8;
 
    `,
    secondary: css`
      background-color: #07A4E8;

    `,
    error: css`
     background-color: #DE5753;
    `,
    success: css`
    background-color: #26B795;
   `,

  };

  return <button css={[baseStyle, styles[type]]}>{children}</button>;
}
