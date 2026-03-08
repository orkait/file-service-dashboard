import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ActivityChartProps {
  timeRange: string;
}

export default function ActivityChart({ timeRange: _timeRange }: ActivityChartProps) {
  // Mock data - in real app, this would come from API based on timeRange
  // TODO: Fetch data based on timeRange parameter
  const data = [
    { date: 'Jan 1', uploads: 45, downloads: 120, deletes: 12 },
    { date: 'Jan 8', uploads: 52, downloads: 145, deletes: 8 },
    { date: 'Jan 15', uploads: 38, downloads: 98, deletes: 15 },
    { date: 'Jan 22', uploads: 67, downloads: 178, deletes: 10 },
    { date: 'Jan 29', uploads: 71, downloads: 203, deletes: 18 },
    { date: 'Feb 5', uploads: 59, downloads: 167, deletes: 14 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>File Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="uploads" fill="#10b981" name="Uploads" />
            <Bar dataKey="downloads" fill="#3b82f6" name="Downloads" />
            <Bar dataKey="deletes" fill="#ef4444" name="Deletes" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
