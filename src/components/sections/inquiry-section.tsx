import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function InquirySection() {
  return (
    <section className="inquiry-section" id="contact">
      <div className="section-shell inquiry-section__layout">
        <div className="inquiry-section__intro" id="inquiry">
          <p className="eyebrow">Let’s talk</p>
          <h2>Tell us what your team <em>needs.</em></h2>
          <p>Share an equipment or supply requirement. MMS contact details and online inquiry submission are awaiting confirmation.</p>
          <div className="contact-details">
            <p><Phone aria-hidden="true" size={17} /><span><strong>Phone</strong>Contact number to be confirmed</span></p>
            <p><Mail aria-hidden="true" size={17} /><span><strong>Email</strong>Email address to be confirmed</span></p>
            <p><MapPin aria-hidden="true" size={17} /><span><strong>Address</strong>Business address to be confirmed</span></p>
            <p><MessageCircle aria-hidden="true" size={17} /><span><strong>WhatsApp</strong>WhatsApp contact to be confirmed</span></p>
          </div>
        </div>
        <form className="inquiry-form">
          <div className="inquiry-form__heading"><span>Inquiry form preview</span><p>Fields are ready for a future verified submission flow.</p></div>
          <label htmlFor="inquiry-name">Name</label><input autoComplete="name" id="inquiry-name" name="name" placeholder="Your name" />
          <label htmlFor="inquiry-email">Email</label><input autoComplete="email" id="inquiry-email" name="email" placeholder="you@example.com" type="email" />
          <label htmlFor="inquiry-requirement">What are you looking for?</label><textarea id="inquiry-requirement" name="requirement" placeholder="Equipment, supply or part details" rows={4} />
          <button disabled type="submit">Online inquiries not enabled yet</button>
          <p className="inquiry-form__note">Nothing is sent or stored by this preview.</p>
        </form>
      </div>
    </section>
  );
}
