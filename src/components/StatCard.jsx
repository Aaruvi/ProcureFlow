
import { ArrowUpRight } from "lucide-react";

function StatCard({ title, value, change, description, icon: Icon, color }) {
  return (
    <div className="stat-card">

      <div className="stat-top">
        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2>{value}</h2>

      <div className="stat-footer">
        <span className="stat-change">
          <ArrowUpRight size={15} />
          {change}
        </span>

        <span className="stat-description">{description}</span>
      </div>

    </div>
  );
}

export default StatCard;
