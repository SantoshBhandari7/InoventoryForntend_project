import * as yup from "yup";

export const LoginSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email format")
    .required("email is required"),
  password: yup.string().required("password is required"),
});

export const RegisterSchema = yup.object({
  full_name: yup.string().required("full_name is required"),
  email: yup
    .string()
    .email("Invalid email format")
    .required("email is required"),
  password: yup
    .string()
    .required("password is required")
    .matches(/[A_Z]/, "at least one capital letter is required")
    .matches(/[a-z]/, "at least one lower case is required")
    .matches(/[0-9]/, "at least one number is required")
    .matches(/[@#$%_]/, "at least one special character is required"),
  confirmPassword: yup
    .string()
    .required("confirm password is required")
    .oneOf([yup.ref("password")], "password is not matched"),
  phone: yup
    .string()
    .required("phone is required")
    .test(
      "phone",
      "Number should be exact 10 digits",
      (value) => !value || /^[0-9]{10}$/.test(value),
    ),
});
