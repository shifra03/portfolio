import { Link } from "react-router-dom";
import { config } from "../config";
import "./styles/CallToAction.css";

const CallToAction = () => {
  const whatsappNumber = config.contact.phone.replace(/\D/g, "");

  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <Link to="/play" className="cta-btn cta-btn-play" data-cursor="disable">
          Play With Me {"->"}
        </Link>

        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn cta-btn-hire"
          data-cursor="disable"
          aria-label="Open WhatsApp chat"
        >
          +91 88266 79773
        </a>
      </div>
    </div>
  );
};

export default CallToAction;
