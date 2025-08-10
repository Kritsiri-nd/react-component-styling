import "./App.css";
import Button from "./components/Button";
import "./components/Button.css";
import Alert from "./components/Alert";
import error from "./assets/error.png";
import info from "./assets/info.png";
import success from "./assets/success.png";
import warning from "./assets/warnning.png";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button type={"primaryBuuton"} textButton={"Primary"} />
        <Button type={"secondaryBuuton"} textButton={"Secondary"} />
        <Button type={"errorBuuton"} textButton={"Error"} />
        <Button type={"successBuuton"} textButton={"Success"} />
      </div>
      
      <hr />
      
      <div className="alert-components-section">
        <Alert
          imgSrc={error}
          textInBox={"This is error alert box"}
          divClass={"errorAlert"}
        />

        <Alert
          imgSrc={warning}
          textInBox={"This is warning alert"}
          divClass={"warningAlert"}
        />

        <Alert
          imgSrc={info}
          textInBox={"This is an info alert"}
          divClass={"infoAlert"}
        />
        
        <Alert
          imgSrc={success}
          textInBox={"This is an success info alert"}
          divClass={"successAlert"}
        />
      </div>
    </div>
  );
}

export default App;
