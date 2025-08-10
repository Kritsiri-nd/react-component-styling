// Start coding here
function Button(props) {
  const { textButton, type} = props;
  return (
    <div>
      <button className={type}>{textButton}</button>
    </div>
  );
}

export default Button;
