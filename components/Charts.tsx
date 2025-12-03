import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
  LabelList
} from 'recharts';

interface Props {
  data: any[];
  type: 'debt' | 'roi' | 'time';
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-gray-200 shadow-xl rounded-lg z-50">
        <p className="font-serif font-bold text-mckinsey-blue">{label}</p>
        <p className="text-sm text-gray-600">
          {payload[0].value} {payload[0].payload.label || ''}
        </p>
      </div>
    );
  }
  return null;
};

export const SlideChart: React.FC<Props> = ({ data, type }) => {
  if (type === 'debt') {
    return (
      <div className="h-64 w-full mt-6">
        <h4 className="text-center text-sm font-semibold text-gray-500 mb-2">Annual Technical Debt (Hours)</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" width={140} tick={{fontSize: 12}} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="hours" radius={[0, 4, 4, 0]} barSize={40}>
               {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#D63C41' : '#00A9F4'} />
                ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === 'time') {
    return (
      <div className="h-64 w-full mt-6">
        <h4 className="text-center text-sm font-semibold text-gray-500 mb-2">Time to Implementation (Days)</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 60, left: 60, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" width={140} tick={{fontSize: 12, fontWeight: 600}} />
            <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={35}>
               {data.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color || '#00A9F4'} />
                ))}
               <LabelList dataKey="value" position="right" formatter={(val: any) => `${val} Days`} style={{ fontSize: '12px', fontWeight: 'bold' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // ROI Chart
  return (
    <div className="h-64 w-full mt-6">
      <h4 className="text-center text-sm font-semibold text-gray-500 mb-2">Platform Value Drivers</h4>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{fontSize: 12}} />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
            {data.map((entry: any, index: number) => (
              <Cell key={`cell-${index}`} fill={index === 2 ? '#00A9F4' : '#94A3B8'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};