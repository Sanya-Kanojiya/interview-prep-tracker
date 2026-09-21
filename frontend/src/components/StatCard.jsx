function StatCard({ title, value }) {
  return (
    <div className="card card-hover p-6">
      <h3 className="stat-label">
        {title}
      </h3>

      <p className="mt-3 font-display text-3xl font-medium tracking-tight text-navy">
        {value}
      </p>
    </div>
  );
}

export default StatCard;
