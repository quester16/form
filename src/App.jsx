import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRef } from "react";
import styles from "./App.module.css";
import { formSchema } from "./schema";

const App = () => {
  const btnRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
    resolver: yupResolver(formSchema),
  });

  const onSubmit = (formData) => {
    if (isValid) console.log("formData", formData);
  };

  if (isValid) btnRef.current?.focus();

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <h1 className={styles.title}>Регистрация</h1>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email
            {errors.email?.message && (
              <div className={styles.errorText}>{errors.email.message}</div>
            )}
          </label>
          <input
            id="email"
            type="email"
            placeholder="Введите ваш email"
            {...register("email")}
            className={styles.input}
            style={{ borderColor: errors.email?.message ? "red" : "" }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>
            Пароль
          </label>
          <input
            id="password"
            type="password"
            placeholder="Введите пароль"
            {...register("password")}
            className={styles.input}
            style={{ borderColor: errors.password?.message ? "red" : "" }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Повторите пароль
            {errors.confirmPassword && (
              <div className={styles.errorText}>
                {errors.confirmPassword?.message}
              </div>
            )}
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Повторите пароль"
            {...register("confirmPassword")}
            className={styles.input}
            style={{
              borderColor: errors.confirmPassword?.message ? "red" : "",
            }}
          />
        </div>

        <div className={styles.errorWrapper}>
          {errors.password && (
            <p className={styles.errorText}>{errors.password?.message}</p>
          )}
        </div>

        <button
          ref={btnRef}
          type="submit"
          className={styles.button}
          // disabled={!errors.root?.message}
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default App;
