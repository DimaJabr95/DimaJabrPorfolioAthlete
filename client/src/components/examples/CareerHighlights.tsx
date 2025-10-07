import CareerHighlights from '../CareerHighlights';
import athleteImage from '@assets/stock_images/professional_athlete_2cfe7442.jpg';

export default function CareerHighlightsExample() {
  return (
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
  );
}
