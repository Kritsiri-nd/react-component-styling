/** @jsxImportSource @emotion/react */ 
import { css } from "@emotion/react";

export default function Alert({ type = "error", message }) {
  const baseStyle = css`
    padding: 12px 20px;
    border-radius: 6px;
    font-size: 20px;
    font-weight: bold;
    gap: 10px;
    width: 650px;
    height: 76px;
    display: flex;
    align-items: center;
  `;

  const typeStyles = {
    error: css`background-color: #F9C8C8; color: #444444`,
    warning: css`background-color:#F9D9C8; color: #444444;`,
    info: css`background-color: #F9EBC8; color: #444444;`,
    success: css`background-color: #CEF7CD; color: #444444;`,
  };

  const icons = {
    error: "/images/frown.png",
    warning: "/images/alert-triangle.png",
    info: "/images/alert-circle.png",
    success: "/images/check-circle.png",
  };

  return (
    <div css={[baseStyle, typeStyles[type]]}>
      <img src={icons[type]} alt={`${type} icon`} width="24" height="24" />
      <span>{message}</span>
    </div>
  );
}
