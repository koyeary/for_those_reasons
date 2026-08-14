const stats: {
  label: string;
  value: number;
  unit?: string;
  danger?: boolean;
}[] = [
  { label: "Overall readiness", value: 58, unit: "/100" },
  { label: "Open risks", value: 17 },
  { label: "Critical / high", value: 5, danger: true },
  { label: "Lowest bus factor", value: 1 },
];

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
  gap: "12px",
  margin: "1.25rem 0",
};

const cardStyle: React.CSSProperties = {
  background: "var(--surface-1)",
  borderRadius: "var(--radius)",
};

const labelStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "13px",
  color: "var(--text-secondary)",
};

const unitStyle: React.CSSProperties = {
  fontSize: "14px",
  color: "var(--text-muted)",
};

const Banner = () => {
  return (
    <div style={gridStyle}>
      {stats.map((stat) => (
        <div key={stat.label} style={cardStyle}>
          <p style={labelStyle}>{stat.label}</p>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "24px",
              fontWeight: 500,

              color: stat.danger ? "var(--text-danger)" : "var(--text-primary)",
            }}
          >
            {stat.value}
            {stat.unit && <span style={unitStyle}>{stat.unit}</span>}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Banner;
