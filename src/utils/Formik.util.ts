// https://stackoverflow.com/questions/72999587/how-do-i-access-a-formik-contexts-validationschema

import { FormikErrors } from 'formik';

export const touchedFromErrors = (errors: FormikErrors<any>) => {
  const touched: { [key: string]: any } = {};

  Object.keys(errors).forEach((key) => {
    if (typeof errors[key] === 'object' && errors[key] !== null) {
      touched[key] = touchedFromErrors(errors[key] as FormikErrors<any>);
    } else {
      touched[key] = true;
    }
  });

  return touched;
};
