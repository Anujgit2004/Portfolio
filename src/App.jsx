import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Project";
import Skills from "./components/Skills";


function App() {
  return (
    <>
      <div><Navbar></Navbar></div>
      <div id='Main'><Hero></Hero></div>
      <div id="About"><About></About></div>
      <div id="Skills"><Skills></Skills></div>
      <div id="Projects"><Projects></Projects></div>
      <div id="Contact"><Contact></Contact></div>
      
    </>
  );
}

export default App;