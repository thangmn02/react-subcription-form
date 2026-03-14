import { Grid, Typography } from '@mui/material';
import RHFTextField from './form-ui/TextField';
import RHFCheckbox from './form-ui/Checkbox';

export default function AddressForm() {
  return (
    <>
      <Typography variant="h6" gutterBottom>Shipping address</Typography>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}><RHFTextField name="firstName" label="First name" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><RHFTextField name="lastName" label="Last name" /></Grid>
        <Grid size={12}><RHFTextField name="address1" label="Address line 1" /></Grid>
        <Grid size={12}><RHFTextField name="address2" label="Address line 2" required={false} /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><RHFTextField name="city" label="City" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><RHFTextField name="state" label="State/Province/Region" required={false} /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><RHFTextField name="zip" label="Zip / Postal code" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><RHFTextField name="country" label="Country" /></Grid>
        <Grid size={12}>
          <RHFCheckbox name="saveAddress" label="Use this address for payment details" />
        </Grid>
      </Grid>
    </>
  );
}