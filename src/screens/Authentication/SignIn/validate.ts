import { Messages } from '@/src/constants';
import * as Yup from 'yup';

export const SignInSchema = Yup.object({
  email: Yup.string()
  .trim()
  .lowercase()
  .matches(
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    Messages.VALID_EMAIL
  )
  .required(Messages.REQUIRED_FIELD),
  password: Yup.string().required(Messages.REQUIRED_FIELD),
}).required('Required');