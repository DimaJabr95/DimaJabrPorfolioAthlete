import { Card } from "@/components/ui/card";

interface SeasonStat {
  season: string;
  ppg: number;
  rpg: number;
  apg: number;
  fgPercent: number;
}

interface StatsSectionProps {
  seasonStats: SeasonStat[];
}

export default function StatsSection({ seasonStats }: StatsSectionProps) {
  return (
    <section id="stats" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-stats-title">Performance Statistics</h2>
          <p className="text-lg text-muted-foreground">Season by season breakdown of on-court excellence</p>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary/10 border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Season</th>
                  <th className="px-6 py-4 text-left font-semibold">PPG</th>
                  <th className="px-6 py-4 text-left font-semibold">RPG</th>
                  <th className="px-6 py-4 text-left font-semibold">APG</th>
                  <th className="px-6 py-4 text-left font-semibold">FG%</th>
                </tr>
              </thead>
              <tbody>
                {seasonStats.map((stat, index) => (
                  <tr 
                    key={index} 
                    className="border-b border-border hover-elevate"
                    data-testid={`row-stat-${index}`}
                  >
                    <td className="px-6 py-4 font-mono font-semibold">{stat.season}</td>
                    <td className="px-6 py-4 font-mono">{stat.ppg.toFixed(1)}</td>
                    <td className="px-6 py-4 font-mono">{stat.rpg.toFixed(1)}</td>
                    <td className="px-6 py-4 font-mono">{stat.apg.toFixed(1)}</td>
                    <td className="px-6 py-4 font-mono">{(stat.fgPercent * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
