import Placeholder from './Placeholder';
import { Clock } from 'lucide-react';

export default function Timekeeping() {
  return (
    <Placeholder
      title="Timekeeping"
      description="Track check-in/check-out and overtime"
      icon={Clock}
    />
  );
}
