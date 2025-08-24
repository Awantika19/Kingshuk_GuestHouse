
import "./map.css";

function Map() {
  return (
    <div className="map-wrapper">
        <div className="info-card">
          <div>
            <h3>Kingsukh Guest House</h3>
            <p>
              beside Barshal Water Tank, Manpur,
              <br />
              Barhanti, West Bengal 723156
            </p>
            <p className="rating">
              3.9 <span> ★★★★☆</span> &nbsp;
              <a href="#reviews">11 reviews</a>
            </p>
            <a
              href="https://www.google.com/maps/place/Kingsukh+Guest+House/@23.586332,86.85979,16z/data=!4m6!3m5!1s0x39f6e3fdd3ff9ebb:0x517a57e3f93c1807!8m2!3d23.5863324!4d86.8597904!16s%2Fg%2F11srygxjp6?hl=en&entry=ttu&g_ep=EgoyMDI1MDgxMC4wIKXMDSoASAFQAw%3D%3D"
              className="larger-view"
            >
              View larger map
            </a>
          </div>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Kingsukh+Guest+House"
            target="_blank"
            rel="noreferrer"
            className="direction-btn"
          >
            Directions
          </a>
        </div>

        <iframe
          title="Kingsukh Guest House Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14674.104255314373!2d87.64060255!3d23.5773669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f78cb332cf6b87%3A0x8aab0fa77e6b46d3!2sKingsukh%20Guest%20House!5e0!3m2!1sen!2sin!4v1692101900000!5m2!1sen!2sin"
          width="100%"
          height="450"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
  );
}
export default Map;