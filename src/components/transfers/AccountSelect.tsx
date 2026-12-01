import InputAdornment from '@mui/material/InputAdornment';
import type { Ref } from 'react';

import { CurrencyAvatar } from '@/components/ui/CurrencyAvatar';
import { FormField } from '@/components/ui/FormField';
import { SelectInput } from '@/components/ui/SelectInput';
import { formatAccountOption } from '@/lib/format';
import type { Account } from '@/lib/types';

type AccountSelectProps = {
  label: string;
  accounts: Account[];
  value: string;
  error?: string;
  placeholder?: string;
  autoFocus?: boolean;
  inputRef?: Ref<HTMLSelectElement>;
  onChange: (accountId: string) => void;
  onBlur: () => void;
};

export function AccountSelect({
  label,
  accounts,
  value,
  error,
  placeholder,
  autoFocus,
  inputRef,
  onChange,
  onBlur,
}: AccountSelectProps) {
  const selectedAccount = accounts.find((account) => account.id === value);

  return (
    <FormField label={label} error={error}>
      {(controlProps) => (
        <SelectInput
          {...controlProps}
          inputRef={inputRef}
          autoFocus={autoFocus}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          startAdornment={
            selectedAccount && (
              <InputAdornment position="start">
                <CurrencyAvatar currency={selectedAccount.currency} />
              </InputAdornment>
            )
          }
        >
          {placeholder !== undefined && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {formatAccountOption(account)}
            </option>
          ))}
        </SelectInput>
      )}
    </FormField>
  );
}
