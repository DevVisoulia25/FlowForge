import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'indigo', subtitle }) => {
  const colorMap = {
    indigo: 'from-brand/20 to-brand/10 text-brand border-brand/30',
    amber: 'from-warning/20 to-warning/10 text-warning-ink border-warning/30',
    emerald: 'from-success/20 to-success/10 text-success-ink border-success/30',
    rose: 'from-danger/20 to-danger/10 text-danger border-danger/30',
    blue: 'from-brand/20 to-brand/10 text-brand border-brand/30'
  };

  const selectedColor = colorMap[color] || colorMap.indigo;

  return (
    <div className="glass-card p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-extrabold text-ink mt-2 tracking-tight">{value}</h3>
          {subtitle && <p className="text-[11px] text-muted mt-1 font-medium">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${selectedColor} border`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
