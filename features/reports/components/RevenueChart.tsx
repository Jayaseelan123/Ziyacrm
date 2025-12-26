import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useInvoices } from '../../../contexts/InvoicesContext';

const RevenueChart: React.FC = () => {
    const { invoices } = useInvoices();

    const chartData = useMemo(() => {
        // Group invoices by month and calculate revenue
        const monthlyRevenue: Record<string, { count: number; revenue: number }> = {};
        
        invoices.forEach(invoice => {
            if (invoice.status === 'Paid') {
                const date = new Date(invoice.issueDate);
                const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                const monthLabel = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
                
                if (!monthlyRevenue[monthKey]) {
                    monthlyRevenue[monthKey] = { count: 0, revenue: 0 };
                }
                
                monthlyRevenue[monthKey].count += 1;
                monthlyRevenue[monthKey].revenue += invoice.total;
            }
        });
        
        // Convert to array and sort by date
        return Object.entries(monthlyRevenue)
            .map(([key, data]) => ({
                name: key,
                label: key.split('-')[1] + '/' + key.split('-')[0].slice(2), // MM/YY format
                revenue: parseFloat(data.revenue.toFixed(2)),
                count: data.count
            }))
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice(-12); // Last 12 months
    }, [invoices]);

    const colors = ['#2a75d1', '#4b8fde', '#6ca9e9', '#8dc4f5', '#aedfff'];

    if (chartData.length === 0) {
        return (
            <div className="h-64 w-full flex items-center justify-center text-gray-500">
                No revenue data available.
            </div>
        );
    }

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                        dataKey="label" 
                        angle={-45} 
                        textAnchor="end" 
                        height={60}
                        tick={{ fontSize: 12 }}
                    />
                    <YAxis />
                    <Tooltip 
                        formatter={(value: number, name: string) => {
                            if (name === 'revenue') {
                                return [`$${value.toLocaleString()}`, 'Revenue'];
                            }
                            return [value, 'Invoices'];
                        }}
                        labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Bar dataKey="revenue" name="Revenue" fill={colors[0]}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RevenueChart;