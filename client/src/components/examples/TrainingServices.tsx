import TrainingServices from '../TrainingServices';

export default function TrainingServicesExample() {
  return (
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
  );
}
