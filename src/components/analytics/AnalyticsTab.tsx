import { useState } from 'react';
import StatCards from './StatCards';
import StorageChart from './StorageChart';
import FileTypeChart from './FileTypeChart';
import ActivityChart from './ActivityChart';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AnalyticsTab() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics</h2>
          <p className="text-muted-foreground mt-1">
            Project usage and performance metrics
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <StatCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StorageChart timeRange={timeRange} />
        <FileTypeChart />
      </div>

      <ActivityChart timeRange={timeRange} />
    </div>
  );
}
