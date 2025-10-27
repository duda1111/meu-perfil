import React from "react";
import Navbar from "./componentes/NavBar";
import Home from "./componentes/Home";
import Escolaridade from "./componentes/Escolaridade";
import Cursos from "./componentes/Cursos";
import Footer from "./componentes/Footer";
import Perfil from "./componentes/Perfil";
import "./index.css";

export default function App () {
  return(
    <div className="font-sans">
      <Navbar/>
      <Home/>
      <Escolaridade/>
      <Perfil/>
      <Cursos/>
      <Footer/>
    </div>
  );
}

