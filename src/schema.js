import * as yup from "yup";

export const formSchema = yup.object().shape({
  email: yup
    .string()
    .email()
    .required("Это обязательное поле!")
    .min(6, "Должно быть не меньше 3 символов"),
  password: yup
    .string()
    .required("Введите пароль")
    .matches(
      /^(?=.*[A-Z])(?=.*\d).+$/gm,
      "Неверный пароль. \nОн должен содержать хотя бы:\n• одну заглавную букву,\n• одну цифру,\n• один специальный символ (@,#,$,%, и т.д.)"
    )
    .min(6, "Пароль быть длиной не менее 6 символов."),
  confirmPassword: yup
    .string()
    .required("Повторите пароль")
    .oneOf([yup.ref("password")], "Пароли должны совпадать"),
});
