import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormField } from "6-shared/ui/FormField";
import { validationSchema } from "../model/validator";
import styles from "./RegistrationForm.module.css";
import type { FormValues } from "../model/types";

export const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: { socialLinks: [{ url: "" }] },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  });

  const onSubmit = (data: FormValues) => {
    console.log("Form data:", data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {isSubmitSuccessful && (
        <p className={styles.success}>Форма успешно отправлена!</p>
      )}

      <FormField
        id="name"
        label="Имя пользователя (username)"
        error={errors.name?.message}
      >
        <input id="name" type="text" {...register("name")} />
      </FormField>

      <FormField id="email" label="Email" error={errors.email?.message}>
        <input id="email" type="email" {...register("email")} />
      </FormField>

      <FormField id="password" label="Пароль" error={errors.password?.message}>
        <input id="password" type="password" {...register("password")} />
      </FormField>

      <FormField
        id="confirmPassword"
        label="Подтверждение пароля"
        error={errors.confirmPassword?.message}
      >
        <input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword")}
        />
      </FormField>

      <div className={styles.socialSection}>
        <p className={styles.socialTitle}>Социальные ссылки</p>

        {fields.map((field, index) => (
          <div key={field.id} className={styles.socialField}>
            <label htmlFor={`socialLinks.${index}.url`}>
              Ссылка {index + 1}
            </label>
            <div className={styles.socialRow}>
              <div className={styles.socialInputWrap}>
                <input
                  id={`socialLinks.${index}.url`}
                  type="url"
                  placeholder="https://github.com/username"
                  {...register(`socialLinks.${index}.url`)}
                />
              </div>
              {fields.length > 1 && (
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => remove(index)}
                >
                  Удалить
                </button>
              )}
            </div>
            {errors.socialLinks?.[index]?.url?.message && (
              <span className={styles.socialError}>
                {errors.socialLinks[index].url.message}
              </span>
            )}
          </div>
        ))}

        <button
          type="button"
          className={styles.addBtn}
          onClick={() => append({ url: "" })}
        >
          + Добавить ссылку
        </button>
      </div>

      <button type="submit" className={styles.submit}>
        Зарегистрироваться
      </button>
    </form>
  );
};
