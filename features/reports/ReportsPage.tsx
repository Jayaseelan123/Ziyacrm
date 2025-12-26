import React from 'react';
import { BarChart2, PieChart, Users, DollarSign } from 'lucide-react';
import SalesFunnelChart from './components/SalesFunnelChart';
import LeadSourceChart from './components/LeadSourceChart';
import RevenueChart from './components/RevenueChart';
import DealStageChart from './components/DealStageChart';

const ReportCard = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center mb-4">
            <Icon className="w-6 h-6 mr-3 text-primary" />
            <h2 className="text-lg font-semibold text-text-main">{title}</h2>
        </div>
        <div>{children}</div>
    </div>
);


const ReportsPage: React.FC = () => {
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-2xl md:text-3xl font-bold text-text-main flex items-center gap-2">
                <BarChart2 className="w-8 h-8" />
                Reports
            </h1>
            <p className="text-text-light mt-1">Visualize your data with custom reports and dashboards.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ReportCard title="Lead Source Performance" icon={Users}>
                <LeadSourceChart />
            </ReportCard>
             <ReportCard title="Sales Funnel Conversion" icon={PieChart}>
                <SalesFunnelChart />
            </ReportCard>
             <ReportCard title="Revenue by Month" icon={DollarSign}>
                <RevenueChart />
            </ReportCard>
             <ReportCard title="Deal Stage Analysis" icon={BarChart2}>
                <DealStageChart />
            </ReportCard>
        </div>
    </div>
  );
};

export default ReportsPage;