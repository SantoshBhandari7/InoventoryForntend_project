import { UseFormRegister } from "react-hook-form";
import { FaStarOfLife } from "react-icons/fa6";

interface IProps {
  label: string;
  id: string;
  placeholder?: string;
  name: string;
  type?: "text" | "email" | "password" | "phone" | "number" | "boolean";
  required?: boolean;
  register: UseFormRegister<any>;
  error?: string;
}

const Input = ({
  id,
  type,
  placeholder,
  name,
  label,
  register,
  required,
  error,
}: IProps) => {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row gap-0.5">
        <label className="font-bold text-md flex flex-row ">{label}</label>
        {required && <FaStarOfLife className="text-red-500 text-sm" />}
      </div>
      <input
        id={id}
        {...register(name)}
        placeholder={placeholder}
        type={type}
        className={`w-full border rounded-md px-2 py-1 hover:outline-1 ${error ? "border-red-500 focus:border-red-600 border-2" : "border-b-green-400 focus:border-cyan-700"}`}
      />
      <small className="text-red-500 h-2">{error}</small>
    </div>
  );
};

export default Input;
