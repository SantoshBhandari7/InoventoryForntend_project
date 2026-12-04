import { boolean } from "yup";

interface IProps {
  label: string;
  type?: "submit" | "reset" | "button";
  disabled?: boolean;
}

const Button = ({ label, type, disabled = false }: IProps) => {
  return (
    <button
      disabled={disabled}
      type={type}
      className="cursor-pointer w-full  py-2 border-bs-indigo-400 rounded-md bg-blue-600 font-bold text-md disabled:cursor-not-allowed disabled:bg-gray-600"
    >
      {label}
    </button>
  );
};

export default Button;
