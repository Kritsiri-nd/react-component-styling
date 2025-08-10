// Start coding here
import "./Alert.css";

function Alert(props) {
  const { imgSrc, textInBox, divClass } = props;
  return (
    <div className={`alert-container ${divClass}`}>
      <img src={imgSrc} alt="Alert icon" />
      <h1>{textInBox}</h1>
    </div>
  );
}
export default Alert;
  