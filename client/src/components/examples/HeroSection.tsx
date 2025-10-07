import HeroSection from '../HeroSection';
import basketballCourtImage from '@assets/stock_images/basketball_court_ind_9b9bc399.jpg';

export default function HeroSectionExample() {
  return (
    <HeroSection
      backgroundImage={basketballCourtImage}
      name="JORDAN SMITH"
      position="Professional Basketball Player & Personal Trainer"
      tagline="Elite Athlete. Expert Trainer. Your Path to Peak Performance."
      stats={{
        ppg: 24,
        apg: 8,
        clients: 150
      }}
    />
  );
}
