import Placeholder from './Placeholder';
import { UserCog } from 'lucide-react';

export default function Profile() {
  return (
    <Placeholder
      title="My Profile"
      description="View and edit your profile"
      icon={UserCog}
    />
  );
}
