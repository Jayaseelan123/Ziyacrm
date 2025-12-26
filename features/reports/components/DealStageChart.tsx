import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useDeals } from '../../../contexts/DealsContext';

const DealStageChart: React.FC = () => {
    const { deals } = useDeals();

    const chartData = useMemo(() => {
        // Group deals by stage and calculate count and value
        const stageData: Record<string, { count: number; value: number }> = {};
        
        deals.forEach(deal => {
            const stage = deal.stage;
            
            if (!stageData[stage]) {
                stageData[stage] = { count: 0, value: 0 };
            }
            
            stageData[stage].count += 1;
            stageData[stage].value += deal.value;
        });
        
        // Convert to array
        return Object.entries(stageData)
            .map(([name, data]) => ({
                name,
                count: data.count,
                value: parseFloat(data.value.toFixed(2))
            }))
            .sort((a, b) => a.name.localeCompare(b.name));
    }, [deals]);

    const colors = ['#2a75d1', '#4b8fde', '#6ca9e9', '#8dc4f5', '#aedfff'];

    if (chartData.length === 0) {
        return (
            <div className="h-64 w-full flex items-center justify-center text-gray-500">
                No deal data available.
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
                    <YAxis yAxisId="count" orientation="left" />
                    <YAxis yAxisId="value" orientation="right" />
                    <Tooltip 
                        formatter={(value: number, name: string) => {
                            if (name === 'count') {
                                return [value, 'Deals'];
                            }
                            return [`$${value.toLocaleString()}`, 'Value'];
                        }}
                    />
                    <Bar yAxisId="count" dataKey="count" name="Deals" fill={colors[0]} />
                    <Bar yAxisId="value" dataKey="value" name="Value" fill={colors[2]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DealStageChart;