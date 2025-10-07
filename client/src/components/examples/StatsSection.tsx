import StatsSection from '../StatsSection';

export default function StatsSectionExample() {
  return (
    <StatsSection
      seasonStats={[
        { season: '2023-24', ppg: 24.5, rpg: 6.2, apg: 8.1, fgPercent: 0.487 },
        { season: '2022-23', ppg: 22.8, rpg: 5.9, apg: 7.6, fgPercent: 0.465 },
        { season: '2021-22', ppg: 21.3, rpg: 5.4, apg: 7.2, fgPercent: 0.452 },
        { season: '2020-21', ppg: 18.9, rpg: 4.8, apg: 6.5, fgPercent: 0.438 }
      ]}
    />
  );
}
