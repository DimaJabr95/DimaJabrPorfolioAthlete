import ContactSection from '../ContactSection';

export default function ContactSectionExample() {
  return (
    <ContactSection
      contactInfo={{
        location: 'Elite Performance Center, Los Angeles, CA',
        phone: '+1 (555) 123-4567',
        email: 'jordan.smith@training.com',
        socials: {
          instagram: '@jordansmith',
          twitter: '@jsmith_hoops',
          youtube: 'JordanSmithTraining'
        }
      }}
    />
  );
}
