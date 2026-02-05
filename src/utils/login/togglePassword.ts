export const togglePasswordVisibility = (
  current: boolean,
  setState: (value: boolean) => void
) => {
  setState(!current);
};
