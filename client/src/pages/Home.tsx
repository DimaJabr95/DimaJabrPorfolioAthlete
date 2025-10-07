import HeroSection from '@/components/HeroSection';
import CareerHighlights from '@/components/CareerHighlights';
import StatsSection from '@/components/StatsSection';
import TrainingServices from '@/components/TrainingServices';
import PhilosophySection from '@/components/PhilosophySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

import basketballCourtImage from '@assets/stock_images/basketball_court_ind_9b9bc399.jpg';
import athleteImage from '@assets/stock_images/professional_athlete_2cfe7442.jpg';
import trainerImage from '@assets/stock_images/personal_fitness_tra_34e0897a.jpg';
import trainingImage1 from '@assets/stock_images/athletic_fitness_tra_b77a7671.jpg';
import trainingImage2 from '@assets/stock_images/athletic_fitness_tra_547b6cdd.jpg';

export default function Home() {
  return (
    <div className="min-h-screen">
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

      <CareerHighlights
        achievements={[
          {
            year: '2023',
            title: 'Conference MVP',
            description: 'Led the team to championship victory with exceptional performance throughout the season.'
          },
          {
            year: '2022',
            title: 'All-Star Selection',
            description: 'Selected for the All-Star game, averaging 24 points and 8 assists per game.'
          },
          {
            year: '2021',
            title: 'Defensive Player Award',
            description: 'Recognized for outstanding defensive skills with highest steals in the league.'
          },
          {
            year: '2020',
            title: 'Rookie of the Year',
            description: 'Made an immediate impact in professional basketball with record-breaking debut season.'
          }
        ]}
        featureImage={athleteImage}
        careerStats={{
          gamesPlayed: 342,
          totalPoints: 8205,
          championships: 2
        }}
      />

      <StatsSection
        seasonStats={[
          { season: '2023-24', ppg: 24.5, rpg: 6.2, apg: 8.1, fgPercent: 0.487 },
          { season: '2022-23', ppg: 22.8, rpg: 5.9, apg: 7.6, fgPercent: 0.465 },
          { season: '2021-22', ppg: 21.3, rpg: 5.4, apg: 7.2, fgPercent: 0.452 },
          { season: '2020-21', ppg: 18.9, rpg: 4.8, apg: 6.5, fgPercent: 0.438 }
        ]}
      />

      <TrainingServices
        programs={[
          {
            title: 'Athletic Performance',
            description: 'Comprehensive training program focused on explosive power, speed, and agility to dominate on the court.',
            duration: '12 weeks • 3 sessions/week',
            price: '$199/month',
            icon: 'performance'
          },
          {
            title: 'Strength & Conditioning',
            description: 'Build functional strength and endurance with customized workout plans tailored to your sport.',
            duration: '8 weeks • 4 sessions/week',
            price: '$249/month',
            icon: 'strength'
          },
          {
            title: 'Skills Development',
            description: 'Master basketball fundamentals with one-on-one coaching covering shooting, ball handling, and court IQ.',
            duration: '6 weeks • 2 sessions/week',
            price: '$179/month',
            icon: 'skills'
          }
        ]}
      />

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

      <TestimonialsSection
        testimonials={[
          {
            name: 'Marcus Johnson',
            role: 'College Basketball Player',
            content: 'Training with Jordan completely transformed my game. His combination of basketball knowledge and fitness expertise helped me improve my vertical jump by 6 inches and earn a starting position.',
            rating: 5
          },
          {
            name: 'Sarah Williams',
            role: 'High School Athlete',
            content: 'The personalized training program was exactly what I needed. Jordan\'s attention to form and technique prevented injuries while helping me get stronger and faster.',
            rating: 5
          },
          {
            name: 'David Chen',
            role: 'Fitness Enthusiast',
            content: 'As someone new to basketball training, Jordan made everything accessible and fun. His coaching style is motivating and he really cares about your progress.',
            rating: 5
          },
          {
            name: 'Alex Martinez',
            role: 'Professional Athlete',
            content: 'The sports-specific conditioning I received was game-changing. My endurance on the court improved dramatically and I recovered faster between games.',
            rating: 5
          },
          {
            name: 'Emily Taylor',
            role: 'Amateur Player',
            content: 'Best investment in my athletic career. The skills training improved my shooting percentage and overall court confidence significantly.',
            rating: 5
          },
          {
            name: 'James Brown',
            role: 'Youth Coach',
            content: 'I send all my players to train with Jordan. His methodology and results-driven approach have helped our entire team level up their performance.',
            rating: 5
          }
        ]}
      />

      <GallerySection
        images={[
          {
            url: basketballCourtImage,
            caption: 'Game Day - Conference Finals 2023',
            type: 'game'
          },
          {
            url: trainingImage1,
            caption: 'Strength Training Session',
            type: 'training'
          },
          {
            url: trainingImage2,
            caption: 'Athletic Performance Drills',
            type: 'training'
          },
          {
            url: trainerImage,
            caption: 'One-on-One Coaching',
            type: 'training'
          }
        ]}
      />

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

      <Footer />
    </div>
  );
}
