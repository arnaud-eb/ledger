import NativeSelect, { type NativeSelectProps } from '@mui/material/NativeSelect';
import OutlinedInput from '@mui/material/OutlinedInput';

import { ChevronDownIcon } from '@/components/ui/icons/ChevronDownIcon';

export function SelectInput(props: Omit<NativeSelectProps, 'input' | 'IconComponent'>) {
  return <NativeSelect {...props} input={<OutlinedInput />} IconComponent={ChevronDownIcon} />;
}
