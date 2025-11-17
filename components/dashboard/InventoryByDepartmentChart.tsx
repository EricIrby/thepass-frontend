'use client';

import { useEffect, useState } from 'react';
import { frappeClient } from '@/lib/frappe-client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function InventoryByDepartmentChart() {
  const [data, setData] = useState<Array<{ department: string; value: number; items: number }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const inventory = await frappeClient.getInventoryBalances();

      // Group by department
      const deptData: Record<string, { value: number; items: number }> = {};
      inventory.forEach((item) => {
        if (!deptData[item.department]) {
          deptData[item.department] = { value: 0, items: 0 };
        }
        deptData[item.department].value += item.quantity * (item.valuation_rate || 0);
        deptData[item.department].items += 1;
      });

      // Convert to array format for chart
      const chartData = Object.entries(deptData).map(([department, data]) => ({
        department,
        value: Math.round(data.value),
        items: data.items,
      }));

      setData(chartData);
    } catch (error) {
      console.error('Error loading inventory data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-80 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-gray-500 dark:text-gray-400">
        No inventory data available
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900 dark:text-white">{payload[0].payload.department}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Value: <span className="font-medium text-blue-600">${payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Items: <span className="font-medium text-green-600">{payload[0].payload.items}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis
            dataKey="department"
            angle={-45}
            textAnchor="end"
            height={80}
            className="text-xs fill-gray-600 dark:fill-gray-400"
          />
          <YAxis className="text-xs fill-gray-600 dark:fill-gray-400" />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="value" fill="#3B82F6" name="Total Value ($)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
