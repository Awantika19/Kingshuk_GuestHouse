
import "./service.css"
import { BsShieldCheck } from "react-icons/bs";
import { BiTimeFive } from "react-icons/bi";
import { MdRestaurantMenu, MdOutlineMap } from "react-icons/md";

function Service() {
  return (
    <div className="services-container">
      {/* <div className="services-image"></div> */}
      <div className="services-content">
        <h5 className="services-title">Services</h5>
        <h2 className="services-heading">Strive Only For The Best.</h2>

        <div className="service-item" data-aos="fade-left">
          <div className="icon-box blue">
            <BsShieldCheck />
          </div>
          <span>High Class Security</span>
        </div>

        <div className="service-item" data-aos="fade-left">
          <div className="icon-box pink">
            <BiTimeFive />
          </div>
          <span>24 Hours Room Service</span>
        </div>

        <div className="service-item" data-aos="fade-left">
          <div className="icon-box purple">
            <MdRestaurantMenu />
          </div>
          <span>Restaurant</span>
        </div>

        <div className="service-item" data-aos="fade-left">
          <div className="icon-box red">
            <MdOutlineMap />
          </div>
          <span>Tourist Guide Support</span>
        </div>
      </div>
    </div>
  );
}
export default Service;
