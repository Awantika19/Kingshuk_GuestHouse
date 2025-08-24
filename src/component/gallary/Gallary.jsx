import "./gallary.css";

import img1 from "../../assets/1.jpg";
import img2 from "../../assets/ayodhya.webp";
import img3 from "../../assets/baranti.webp";
import img4 from "../../assets/flower.jpg";
import img5 from "../../assets/mithonDam.webp";
import img6 from "../../assets/out.jpg";
import img7 from "../../assets/palash.webp";
import img8 from "../../assets/recep.jpg";
import img9 from "../../assets/room1.jpg";
import img10 from "../../assets/service.jpg";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

function Gallary() {
  return (
    <div className="gallery-container">
      <h2 className="gallery-title">GALLERY</h2>
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img
              src={img}
              alt={`gallery-${index}`}
              className="gallery-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallary;
