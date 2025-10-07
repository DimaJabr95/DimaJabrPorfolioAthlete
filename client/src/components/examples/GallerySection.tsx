import GallerySection from '../GallerySection';
import basketballCourtImage from '@assets/stock_images/basketball_court_ind_9b9bc399.jpg';
import trainingImage1 from '@assets/stock_images/athletic_fitness_tra_b77a7671.jpg';
import trainingImage2 from '@assets/stock_images/athletic_fitness_tra_547b6cdd.jpg';
import trainerImage from '@assets/stock_images/personal_fitness_tra_34e0897a.jpg';

export default function GallerySectionExample() {
  return (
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
  );
}
