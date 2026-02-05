import "./App.css";
import Board from "./assets/Components/Board";
import Card from "./assets/Components/Card";
import Family from "./assets/Components/Family";
import Footer from "./assets/Components/Footer";
import Hero from "./assets/Components/Hero";
import Navbar from "./assets/Components/Navbar";
import Service from "./assets/Components/Service";
import Work from "./assets/Components/Work";

function App() {
  return (
    <div>
      <Navbar />
      <Hero/>
      <br/>
      <br></br>
      <br></br>
      <Card/>
      <br></br>
      <br></br>
      <Work/>
      <br/>
      <br/>
      <br />
      <Service/>
      <br/>
      <br></br>
      <br/>
      <br/>
      <Board/>
      <br/>
      <br/>
      <br/>
      <Family/>
      <br></br>
      <br/>
      <br/>
      <Footer/>
      

    </div>
  );
}

export default App;
