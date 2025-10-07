import PhilosophySection from '../PhilosophySection';
import trainerImage from '@assets/stock_images/personal_fitness_tra_34e0897a.jpg';

export default function PhilosophySectionExample() {
  return (
    <PhilosophySection
      image={trainerImage}
      philosophy="Success in basketball and fitness isn't just about physical training—it's about mental toughness, strategic thinking, and unwavering dedication. I combine elite athletic experience with proven training methodologies to help you unlock your full potential."
      methodology={[
        'Personalized training plans tailored to individual goals and capabilities',
        'Progressive overload principles for continuous strength and skill improvement',
        'Sport-specific drills that translate directly to game performance',
        'Mental conditioning and visualization techniques used by professional athletes',
        'Injury prevention strategies and proper recovery protocols'
      ]}
      certifications={[
        {
          name: 'Certified Strength & Conditioning Specialist (CSCS)',
          organization: 'National Strength and Conditioning Association'
        },
        {
          name: 'Certified Personal Trainer (CPT)',
          organization: 'American Council on Exercise'
        },
        {
          name: 'Sports Performance Coach',
          organization: 'International Sports Sciences Association'
        }
      ]}
    />
  );
}
