import * as yup from 'yup';
import { useTranslation } from 'react-i18next';

export const useLoginSchema = () => {
  const { t } = useTranslation();

  return yup.object().shape({
    email: yup
      .string()
      .required(t('login.errors.emailRequired'))
      .email(t('login.errors.invalidEmail')),
    password: yup
      .string()
      .required(t('login.errors.passwordRequired'))
      .min(6, t('login.errors.passwordLength')),
  });
};
