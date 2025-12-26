import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useLeads } from '../../../contexts/LeadsContext';

const LeadSourceChart: React.FC = () => {
    const { leads } = useLeads();

    const chartData = useMemo(() => {
        // Group leads by source
        const sourceMap: Record<string, number> = {};
        
        leads.forEach(lead => {
            const source = lead.source || 'Unknown';
            sourceMap[source] = (sourceMap[source] || 0) + 1;
        });
        
        // Convert to array and sort by count
        return Object.entries(sourceMap)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 10); // Top 10 sources
    }, [leads]);

    const colors = ['#2a75d1', '#4b8fde', '#6ca9e9', '#8dc4f5', '#aedfff'];

    if (chartData.length === 0) {
        return (
            <div className="h-64 w-full flex items-center justify-center text-gray-500">
                No lead data available.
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
                        dataKey="name" 
                        angle={-45} 
                        textAnchor="end" 
                        height={60}
                        tick={{ fontSize: 12 }}
                    />
                    <YAxis />
                    <Tooltip formatter={(value: number) => [`${value} leads`, 'Leads']} />
                    <Bar dataKey="value" name="Leads">
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LeadSourceChart;