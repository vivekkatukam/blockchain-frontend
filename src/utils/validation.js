// utils/validation.js
export const validateForm = (form) => {
  if (!form.name || !form.email || !form.documentNumber) {
    return "All fields are required.";
  }
  return null;
};