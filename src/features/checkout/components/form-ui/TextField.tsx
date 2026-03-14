import { TextField, type TextFieldProps } from '@mui/material';
import { useFormContext, Controller } from 'react-hook-form';

type RHFTextFieldProps = TextFieldProps & { name: string };

export default function RHFTextField({ name, ...other }: RHFTextFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          fullWidth
          variant="standard"
          error={!!error}
          helperText={error?.message}
          {...other}
        />
      )}
    />
  );
}