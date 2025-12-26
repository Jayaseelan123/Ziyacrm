import React, { useMemo } from 'react';
import { FunnelChart, Funnel, Tooltip, ResponsiveContainer, LabelList, Cell } from 'recharts';
import { useLeads } from '../../../contexts/LeadsContext';
import type { LeadStatus } from '../../../types';

const funnelStages: LeadStatus[] = ['New', 'Contacted', 'Proposal', 'Closed - Won'];

// This defines which statuses are counted for each stage of the funnel, assuming a linear progression.
const includedStatusesForCount: Record<LeadStatus, LeadStatus[]> = {
    'New': ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Closed - Won'],
    'Contacted': ['Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Closed - Won'],
    'Proposal': ['Qualified', 'Proposal', 'Negotiation', 'Closed - Won'],
    'Closed - Won': ['Closed - Won'],
    // These are not part of the main funnel stages but are needed for the type definition.
    'Negotiation': [],
    'Lost': [],
    'Qualified': [],
};


const SalesFunnelChart: React.FC = () => {
    const { leads } = useLeads();

    const funnelData = useMemo(() => {
        const data = funnelStages.map(stage => {
            const count = leads.filter(lead => includedStatusesForCount[stage].includes(lead.status)).length;
            return {
                name: stage,
                value: count,
            };
        });

        // This ensures funnel values are always descending, which is a requirement for a funnel chart.
        // It's a safeguard, as the logic above should already produce descending values.
        for (let i = 0; i < data.length - 1; i++) {
            if (data[i].value < data[i+1].value) {
                data[i+1].value = data[i].value;
            }
        }
        return data;

    }, [leads]);

    const colors = ['#2a75d1', '#4b8fde', '#6ca9e9', '#8dc4f5'];

    if (funnelData.every(d => d.value === 0)) {
        return (
            <div className="h-64 w-full flex items-center justify-center text-gray-500">
                No lead data available for the sales funnel.
            </div>
        )
    }

    return (
        <div className="h-64 w-full -ml-4">
            <ResponsiveContainer width="100%" height="100%">
                <FunnelChart>
                    <Tooltip formatter={(value: number, name: string) => [`${value} leads`, name]} />
                    <Funnel
                        dataKey="value"
                        data={funnelData}
                        isAnimationActive
                    >
                        {funnelData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                        <LabelList position="right" fill="#333333" stroke="none" dataKey="name" />
                        <LabelList position="center" fill="#ffffff" stroke="none" dataKey="value" formatter={(value: number) => value} />
                    </Funnel>
                </FunnelChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SalesFunnelChart;
