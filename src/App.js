import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Routing from "./components/routing/Routing";
import NavbarBoostarp from "./components/navbar/Navbar";


function App() {
  return (
    <>
      <BrowserRouter>
        <NavbarBoostarp />
        <Routing />
      </BrowserRouter>
    </>
  );
}

export default App;
