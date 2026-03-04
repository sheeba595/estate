import { Routes, Route } from "react-router-dom";

import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import Home from "./Home/Home";
import Buy from "./Home/Buy";
import About from "./About/About";
import Choose from "./Home/Choose";
import Properties from "./Home/Properties";
import Agent from "./Agent/Agent";
import Rent from "./Rent/Rent";
import Buy_prop from "./Buy_Prop/Buy_prop";
import Property from "./Properties/Property";
import Prop from "./Property_1/Prop";
import Contact from "./Contact/Contact";
 
 

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<>
        <Home /> <Buy/><Properties/> <Choose/><Footer/>
        
        </>
      } />
        <Route path="/about" element={<About />} />
      </Routes>
<Routes>
  <Route path="/agent" element={
    <>
    
    <Agent/>
    </>
  }/>
</Routes>
<Routes>
  <Route path="/rent" element={
  <>
  <Rent/>
  </>}
    />
</Routes>

<Routes>
  <Route path="/buy" element={
  <><Buy_prop/>
  </>}/>
</Routes>

<Routes>
  <Route path="/properties" element={<>
  <Prop/>
  </>}/>
</Routes>
<Routes >
  <Route path="/property" element={<>
  <Property/>
  </>}/>
</Routes>

<Routes>
  <Route path="/contact" element={<>
  <Contact/>
  </>}/>
</Routes>
      <Footer />
    </>
  );
}

export default App;