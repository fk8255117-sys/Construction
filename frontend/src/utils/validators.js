export const isOnlyText = (v) => /^[A-Za-z\s]+$/.test(v);
export const isPhone = (v) => /^[0-9]{10}$/.test(v);
export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);
export const isPositiveNumber = (v) => !isNaN(v) && Number(v) > 0;
export const isNotEmpty = (v) => v && v.toString().trim() !== "";
