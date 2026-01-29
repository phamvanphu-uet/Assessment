import { Messages } from '@/src/constants';
import * as Yup from 'yup';

export const SignUpSchema = Yup.object({
  name: Yup.string().required(Messages.REQUIRED_FIELD),
  email: Yup.string()
  .trim()
  .lowercase()
  .matches(
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    Messages.VALID_EMAIL
  )
  .required(Messages.REQUIRED_FIELD),
  password: Yup.string()
    .min(6, 'At least 6 characters')
    .matches(/[A-Z]/, 'At least one uppercase letter')
    .matches(/[a-z]/, 'At least one lowercase letter')
    .matches(/[0-9]/, 'At least one number')
    .matches(/[@$!%*?&#]/, 'At least one special character')
    .required(Messages.REQUIRED_FIELD),
}).required('Required');