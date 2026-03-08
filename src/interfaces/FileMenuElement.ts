export interface FileMenuElement {
  id: string;
  command: CallableFunction;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  disabled?: boolean;
  color?: string;
}
