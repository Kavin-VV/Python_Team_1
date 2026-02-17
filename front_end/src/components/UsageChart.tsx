import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell } from
'recharts';
import { useData } from '../context/DataContext';
import { ResourceType } from '../types';
export function UsageChart() {
  const { bookings } = useData();
  // Aggregate bookings by resource type
  const data = useMemo(() => {
    const counts: Record<ResourceType, number> = {
      LAB: 0,
      CLASSROOM: 0,
      EVENT_HALL: 0,
      COMPUTER: 0
    };
    bookings.forEach((b) => {
      if (counts[b.resourceType] !== undefined) {
        counts[b.resourceType]++;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value
    }));
  }, [bookings]);
  const colors = ['#f59e0b', '#d97706', '#b45309', '#fbbf24'];
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5
          }}>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e5e7eb" />

          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: '#6b7280',
              fontSize: 12
            }}
            dy={10} />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{
              fill: '#6b7280',
              fontSize: 12
            }} />

          <Tooltip
            cursor={{
              fill: '#fef3c7',
              opacity: 0.4
            }}
            contentStyle={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} />

          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) =>
            <Cell
              key={`cell-${index}`}
              fill={colors[index % colors.length]} />

            )}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>);

}