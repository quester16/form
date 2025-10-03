import { useRef, useState } from "react";
import styles from "./App.module.css";

// email => больше 6 символов
// password => больше 6 символов
//             обязательно включать -- 1 заглавный символ, #, цифры

const App = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const btnRef = useRef(null);

  const [isPasswordError, setIsPasswordError] = useState(false);
  const [isEmailError, setIsEmailError] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const isPasswordMatch = password.match(/^(?=.*[A-Z])(?=.*\d).+$/gm);
    let isEmailMatch = false;

    if (email.length > 6) isEmailMatch = true;
    if (password === verifyPassword) {
      if (!isPasswordMatch || password.length < 6) {
        setIsPasswordError(true);
        return setError(
          "Пароль введён некорректно.\nОн должен содержать хотя бы:\n• одну заглавную букву,\n• одну цифру,\n• один специальный символ (@,#,$,%, и т.д.),\nи быть длиной не менее 6 символов."
        );
      }
      if (!isEmailMatch) {
        setIsEmailError(true);
        return setError("Почта должна быть длиной не менее 6 символов");
      }
    } else {
      setIsPasswordError(true);
      return setError("Пароли не совпадают");
    }

    setError(null);
    setIsEmailError(false);
    setIsPasswordError(false);
    console.log(email, "\npassword ", password);
  };

  const handleEmail = (e) => {
    setError(null);
    const newEmail = e.target.value;
    setEmail(newEmail);
    if (newEmail.length < 6) setIsEmailError(true);
    else setIsEmailError(false);
  };

  const handlePassword = (e) => {
    setError(null);
    setPassword(e.target.value);
    if (password.length < 6) setIsPasswordError(true);
    else setIsPasswordError(false);
  };

  const handleVerifyPassword = (e) => {
    setError(null);
    const newValue = e.target.value;
    setVerifyPassword(newValue);
    if (password.length < 6) setIsPasswordError(true);
    else setIsPasswordError(false);

    if (password === newValue && !isEmailError) btnRef.current.focus();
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
            id="email"
            type="email"
            placeholder="Введите ваш email"
            required
            value={email}
            onChange={handleEmail}
            className={styles.input}
            style={{ borderColor: isEmailError ? "red" : "" }}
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
            required
            value={password}
            onChange={handlePassword}
            className={styles.input}
            style={{ borderColor: isPasswordError ? "red" : "" }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Повторите пароль
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Повторите пароль"
            required
            value={verifyPassword}
            onChange={handleVerifyPassword}
            className={styles.input}
            style={{ borderColor: isPasswordError ? "red" : "" }}
          />
        </div>

        <div className={styles.errorWrapper}>
          {error && <p className={styles.errorText}>{error}</p>}
        </div>

        <button
          ref={btnRef}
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

export default App;
