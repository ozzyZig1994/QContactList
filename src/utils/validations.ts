export const validateEmail = (mail: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(mail);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

export const validateName = (name: string): boolean => {
  return name.length >= 2 && name.length <= 50 && name !== null;
};
