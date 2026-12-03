import { Send } from 'lucide-react'
import { ctaBanner } from '../data/siteContent'

const CtaBanner = ({ onContactClick, label = ctaBanner.label, description, buttonText = ctaBanner.buttonText }) => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-inner">
          <p className="cta-label">{label}</p>
          {description && <p className="cta-description">{description}</p>}
          <button className="btn-primary" onClick={onContactClick}>
            {buttonText}
            <Send size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner
