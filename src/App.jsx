import Home from './Home';
import About from './About';
import Contact from './Contact';
import Navbar from './Navbar';
import './assets/style.css';
import { Route, Routes } from "react-router-dom";
function App(){
  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </>
    
  )
}
export default App;