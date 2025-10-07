import TestimonialsSection from '../TestimonialsSection';

export default function TestimonialsSectionExample() {
  return (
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
  );
}
