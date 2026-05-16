import "./App.css";
import { BrowserRouter } from "react-router-dom";
import Router from "./modules/Router/Router";
import environmentUtil from "../shared/utils/environment.util";

function App() {

  console.log(environmentUtil.baseUrl)

  return (
      <BrowserRouter>
        <Router />
      </BrowserRouter>
  );
}

export default App;
