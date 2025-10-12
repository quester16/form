import { useRef, useState } from "react";
import { REGEXP } from "../../constants";
import { checkInputLength } from "../../utils/checkInputLength";
import styles from "./styles.module.css";

const passwordErrorMessage =
  "Пароль введён некорректно.\nОн должен содержать хотя бы:\n• одну заглавную букву,\n• одну цифру,\n• один специальный символ (@,#,$,%, и т.д.),\nи быть длиной не менее 6 символов.";

export const RegisterForm = () => {
  const [formState, setFormState] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const buttonRef = useRef(null);

  const [isPasswordError, setIsPasswordError] = useState(false);
  const [isEmailError, setIsEmailError] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const isPasswordMatch = formState.password.match(REGEXP);

    if (formState.password === formState.confirmPassword) {
      if (!isPasswordMatch) {
        setIsPasswordError(true);
        return setError(passwordErrorMessage);
      }
    } else {
      setIsPasswordError(true);
      return setError("Пароли не совпадают");
    }

    setError(null);
    setIsEmailError(false);
    setIsPasswordError(false);
    console.log(formState.email, "\npassword ", formState.password);
  };

  const handleInputChange = (event) => {
    if (error) setError(null);

    setFormState({
      ...formState,
      [event.target.name]: event.target.value,
    });

    if (event.target.name === "email")
      checkInputLength(event.target.value, setIsEmailError);
    if (event.target.name === "password")
      checkInputLength(event.target.value, setIsPasswordError);

    if (event.target.name === "confirmPassword") {
      if (formState.password === event.target.value && !isEmailError)
        buttonRef.current.focus();
    }
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Регистрация</h1>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Введите ваш email"
            required
            value={formState.email}
            onChange={handleInputChange}
            className={styles.input}
            style={{ borderColor: isEmailError ? "red" : "" }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>
            Пароль
          </label>
          <input
            name="password"
            type="password"
            placeholder="Введите пароль"
            required
            value={formState.password}
            onChange={handleInputChange}
            className={styles.input}
            style={{ borderColor: isPasswordError ? "red" : "" }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Повторите пароль
          </label>
          <input
            name="confirmPassword"
            type="password"
            placeholder="Повторите пароль"
            required
            value={formState.confirmPassword}
            onChange={handleInputChange}
            className={styles.input}
            style={{ borderColor: isPasswordError ? "red" : "" }}
          />
        </div>

        <div className={styles.errorWrapper}>
          {error && <p className={styles.errorText}>{error}</p>}
        </div>

        <button
          ref={buttonRef}
          type="submit"
          className={styles.button}
          disabled={error !== null}
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};
