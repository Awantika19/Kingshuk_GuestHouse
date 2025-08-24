import "./style.css";
import "aos/dist/aos.css";
import Header from "./header/Header";
import About from "./about/About";
import Room from "./room/Room";
import Service from "./servicee/service";
import States from "./states/States";
import Gallary from "./gallary/Gallary";
import Contact from "./contact/Contact";
import Map from "./map/Map";
import Footer from "./footer/Footer";


const GuestHouse = () => {
  return (
    <div>
      <Header />

       <About />
      
      <Room />
      
      <Service />

      <States />

      <Gallary />

        <Contact />

      <Map />

      <Footer></Footer>
    </div>
  );
};

export default GuestHouse;
