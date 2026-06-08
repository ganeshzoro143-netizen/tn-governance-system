import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const StatCard = ({ title, value, icon, color = 'navy', trend, trendValue }) => {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="flex-1">
        <div className="stat-card__value">{value}</div>
        <div className="stat-card__label">{title}</div>
        
        {trend && (
          <div className={`stat-card__trend stat-card__trend--${trend}`}>
            {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      
      <div className={`stat-card__icon stat-card__icon--${color}`}>
        {icon}
      </div>
    </div>
  );
};

export const StatusBadge = ({ status }) => {
  const getStatusConfig = (s) => {
    switch (s.toLowerCase()) {
      case 'submitted': return { class: 'badge--submitted', label: 'Submitted' };
      case 'assigned': return { class: 'badge--assigned', label: 'Assigned' };
      case 'in progress': return { class: 'badge--progress', label: 'In Progress' };
      case 'solved': return { class: 'badge--solved', label: 'Resolved' };
      case 'overdue': return { class: 'badge--overdue', label: 'Overdue' };
      case 'high': return { class: 'badge--high', label: 'High Priority' };
      case 'medium': return { class: 'badge--medium', label: 'Medium Priority' };
      case 'low': return { class: 'badge--low', label: 'Low Priority' };
      default: return { class: 'badge--submitted', label: s };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`badge ${config.class}`}>
      {config.label}
    </span>
  );
};
