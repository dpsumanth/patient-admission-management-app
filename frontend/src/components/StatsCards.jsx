import { Activity, CheckCircle2, Users } from 'lucide-react';

export default function StatsCards({ stats }) {
  const cards = [
    {
      label: 'Total Patients',
      value: stats.total,
      icon: Users,
      tone: 'total',
    },
    {
      label: 'Currently Admitted',
      value: stats.admitted,
      icon: Activity,
      tone: 'admitted',
    },
    {
      label: 'Discharged',
      value: stats.discharged,
      icon: CheckCircle2,
      tone: 'discharged',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Admission summary statistics">
      {cards.map(({ label, value, icon: Icon, tone }) => (
        <article key={label} className={`stat-card stat-card--${tone}`}>
          <div className="stat-info">
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{value}</strong>
          </div>
          <div className="stat-icon" aria-hidden="true">
            <Icon size={22} />
          </div>
        </article>
      ))}
    </section>
  );
}
