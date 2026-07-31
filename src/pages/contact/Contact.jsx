import ContactCTA from "./ContactCTA";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";
import ContactInfo from "./ContactInfo";
import SupportCards from "./SupportCards";
import SupportProcess from "./SupportProcess";
import WhyContact from "./WhyContact";


const Contact = () => {
  return (
    <main className="bg-[#050816] text-white overflow-x-hidden">
      <ContactHero/>
      <ContactInfo/>
      <ContactForm/>
      <SupportCards/>
      <WhyContact/>
      <SupportProcess/>
      <ContactCTA/>
    </main>
  );
};

export default Contact;