
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Hobbies from "./components/Hobbies";
import Dreams from "./components/Dreams";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Gallery from "./components/Gallery";
import Welcome from "./components/Welcome";
import FlowerBackground  from "./components/FlowerBackground";"./FlowerBackground.css";
import FoodFun from "./components/FoodFun";
import SmileEnvelope from "./components/SmileEnvelope";
import SecretLetter from "./components/SecretLetter";
import SecretLoveDiary from "./components/SecretLoveDiary";
function App() {
  return (
    <div className="scrapbook-app">
      <FlowerBackground />

      <div className="app-content">
        <Welcome />
        <Navbar />
        <Home />
        <About />
        <Hobbies />
        <FoodFun/>
        <Gallery />
        <Dreams />
        <SecretLetter/>
        <SmileEnvelope/>
        <SecretLoveDiary/>
        <Contact />
        <Footer />
        <BackToTop />
      </div>

    </div>
  );
}

export default App;
