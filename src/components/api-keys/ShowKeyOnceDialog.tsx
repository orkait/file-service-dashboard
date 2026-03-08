import { useState } from 'react';
import { Copy, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import type { APIKey } from '@/types';

interface ShowKeyOnceDialogProps {
  apiKey: APIKey | null;
  open: boolean;
  onClose: () => void;
}

export default function ShowKeyOnceDialog({
  apiKey,
  open,
  onClose,
}: ShowKeyOnceDialogProps) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (apiKey?.fullKey) {
      navigator.clipboard.writeText(apiKey.fullKey);
      setCopied(true);
      toast.success('API key copied to clipboard');
    }
  };

  const handleClose = () => {
    if (acknowledged) {
      setAcknowledged(false);
      setCopied(false);
      onClose();
    }
  };

  if (!apiKey) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Save Your API Key
          </DialogTitle>
          <DialogDescription>
            This key will only be shown once. Make sure to copy it now!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Success Alert */}
          <Alert className="bg-green-50 border-green-200">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              API key "{apiKey.name}" created successfully
            </AlertDescription>
          </Alert>

          {/* Key Display */}
          <div className="space-y-2">
            <Label>Your API Key</Label>
            <div className="flex gap-2">
              <div className="flex-1 bg-muted p-3 rounded-lg font-mono text-sm break-all">
                {apiKey.fullKey}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
                className="shrink-0"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            {copied && (
              <p className="text-xs text-green-600 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Copied to clipboard
              </p>
            )}
          </div>

          {/* Warning */}
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Important:</strong> Store this key securely. You won't be able to see it again.
              If you lose it, you'll need to create a new key.
            </AlertDescription>
          </Alert>

          {/* Key Details */}
          <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span className="font-medium">{apiKey.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Permissions:</span>
              <span className="font-medium">{apiKey.permissions.join(', ')}</span>
            </div>
            {apiKey.expiresAt && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Expires:</span>
                <span className="font-medium">
                  {new Date(apiKey.expiresAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>

          {/* Acknowledgment */}
          <div className="flex items-start gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <Checkbox
              id="acknowledge"
              checked={acknowledged}
              onCheckedChange={(checked) => setAcknowledged(checked === true)}
            />
            <Label
              htmlFor="acknowledge"
              className="cursor-pointer text-sm leading-relaxed"
            >
              I have copied and securely stored this API key. I understand that I won't be able to
              see it again.
            </Label>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleClose} disabled={!acknowledged}>
            I've Saved the Key
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
