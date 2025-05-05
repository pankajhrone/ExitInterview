import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { MetricCardProps } from '../../types';

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  description,
  icon,
  trend,
  className = '',
}) => {
  return (
    <div className={`bg-primary-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-medium text-secondary-500">{title}</h3>
          <p className="text-3xl font-bold mt-2 text-white">{value}</p>
        </div>
        <div className="p-3 rounded-xl bg-primary-700/50 text-secondary-500">
          {icon}
        </div>
      </div>
      
      {trend && (
        <div className="flex items-center">
          <span className={`flex items-center text-sm font-medium ${
            trend.isPositive ? 'text-accent-500' : 'text-error-500'
          }`}>
            {trend.isPositive ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
            {Math.abs(trend.value)}%
          </span>
          {description && <span className="ml-2 text-sm text-primary-300">{description}</span>}
        </div>
      )}
      
      {!trend && description && (
        <p className="text-sm text-primary-300">{description}</p>
      )}
    </div>
  );
};

export default MetricCard;