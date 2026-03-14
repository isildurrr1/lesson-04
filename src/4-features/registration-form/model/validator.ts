import * as yup from 'yup'
import type { FormValues } from './types'

export const validationSchema: yup.ObjectSchema<FormValues> = yup.object({
  name: yup.string().required('Имя обязательно').min(2, 'Минимум 2 символа'),
  email: yup.string().required('Email обязателен').email('Некорректный email'),
  password: yup
    .string()
    .required('Пароль обязателен')
    .min(6, 'Минимум 6 символов'),
  confirmPassword: yup
    .string()
    .required('Подтверждение пароля обязательно')
    .oneOf([yup.ref('password')], 'Пароли не совпадают'),
  socialLinks: yup
    .array()
    .of(
      yup.object({
        url: yup
          .string()
          .required('Ссылка обязательна')
          .url('Некорректный URL'),
      }),
    )
    .required()
    .default([{ url: '' }]),
})
