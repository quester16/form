export const checkInputLength = (inputName, inputErrorSetter) => {
  if (inputName.length < 6) inputErrorSetter(true);
  else inputErrorSetter(false);
};
