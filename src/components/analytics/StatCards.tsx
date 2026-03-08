import { HardDrive, File, Activity, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatBytes } from '@/lib/utils';

export default function StatCards() {
  const stats = {
    storageUsed: 2.4 * 1024 * 1024 * 1024, // 2.4 GB
    storageQuota: 10 * 1024 * 1024 * 1024, // 10 GB
    fileCount: 1247,
    apiCalls: 15234,
    bandwidth: 45.6 * 1024 * 1024 * 1024, // 45.6 GB
  };

  const storagePercentage = (stats.storageUsed / stats.storageQuota) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Storage Used */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
          <HardDrive className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatBytes(stats.storageUsed)}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {storagePercentage.toFixed(1)}% of {formatBytes(stats.storageQuota)}
          </p>
          <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${storagePercentage}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* File Count */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Files</CardTitle>
          <File className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.fileCount.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Across all folders
          </p>
        </CardContent>
      </Card>

      {/* API Calls */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">API Calls</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.apiCalls.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mt-1">
            This month
          </p>
        </CardContent>
      </Card>

      {/* Bandwidth */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Bandwidth</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatBytes(stats.bandwidth)}</div>
          <p className="text-xs text-muted-foreground mt-1">
            This month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
