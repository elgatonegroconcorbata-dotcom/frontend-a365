import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { Router } from "./modules/Router/Router";
import { requestClientUtil } from "../shared/utils/requestClient.util";
import { environmentUtil } from "../shared/utils/createEnvironment.util";
function App() {
  
  return (
      <BrowserRouter>
        <Router 
          requestClientUtil={requestClientUtil}
          environment={environmentUtil}
        />
      </BrowserRouter>
  );
}

export default App;
