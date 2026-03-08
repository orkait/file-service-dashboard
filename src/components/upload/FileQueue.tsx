import { File, CheckCircle2, XCircle, Loader2, X, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import useUploadStore from '@/stores/uploadStore';
import { formatBytes } from '@/lib/utils';
import { useParams } from 'react-router-dom';

export default function FileQueue() {
  const { id: projectId } = useParams<{ id: string }>();
  const { queue, removeFromQueue, retryUpload, clearCompleted } = useUploadStore();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'uploading':
        return <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />;
      default:
        return <File className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="default" className="bg-green-500">Complete</Badge>;
      case 'error':
        return <Badge variant="destructive">Failed</Badge>;
      case 'uploading':
        return <Badge variant="default" className="bg-blue-500">Uploading</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  const completedCount = queue.filter((item) => item.status === 'success').length;
  const hasCompleted = completedCount > 0;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold">Upload Queue</h3>
          <p className="text-sm text-muted-foreground">
            {completedCount} of {queue.length} completed
          </p>
        </div>
        {hasCompleted && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearCompleted}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Completed
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {queue.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 bg-muted rounded-lg"
          >
            {/* Icon */}
            <div className="shrink-0">
              {getStatusIcon(item.status)}
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="font-medium truncate" title={item.file.name}>
                  {item.file.name}
                </p>
                {getStatusBadge(item.status)}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <span>{formatBytes(item.file.size)}</span>
                <span>•</span>
                <span>{item.folder}</span>
                <span>•</span>
                <span>{item.isPublic ? 'Public' : 'Private'}</span>
              </div>

              {/* Progress Bar */}
              {item.status === 'uploading' && (
                <div className="space-y-1">
                  <Progress value={item.progress} className="h-1" />
                  <p className="text-xs text-muted-foreground">
                    {item.progress}%
                  </p>
                </div>
              )}

              {/* Error Message */}
              {item.status === 'error' && item.error && (
                <p className="text-xs text-red-500">{item.error}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0">
              {item.status === 'error' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => projectId && retryUpload(item.id, projectId)}
                >
                  Retry
                </Button>
              )}
              {item.status !== 'uploading' && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFromQueue(item.id)}
                  aria-label="Remove from queue"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
