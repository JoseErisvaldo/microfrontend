import "./App.css";
import { Link } from "react-router";

function App() {
  return (
    <>
      Seja bem vindo a minha landing page <br />
      <Link to="support">Suporte</Link>
      <Link to="about">Sobre</Link>
    </>
  );
}

export default App;
