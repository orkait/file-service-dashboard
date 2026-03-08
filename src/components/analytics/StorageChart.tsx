import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface StorageChartProps {
  timeRange: string;
}

export default function StorageChart({ timeRange: _timeRange }: StorageChartProps) {
  // Mock data - in real app, this would come from API based on timeRange
  // TODO: Fetch data based on timeRange parameter
  const data = [
    { date: 'Jan 1', value: 1.2 },
    { date: 'Jan 8', value: 1.5 },
    { date: 'Jan 15', value: 1.7 },
    { date: 'Jan 22', value: 1.9 },
    { date: 'Jan 29', value: 2.1 },
    { date: 'Feb 5', value: 2.4 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Storage Usage Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              label={{ value: 'GB', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--primary))' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
