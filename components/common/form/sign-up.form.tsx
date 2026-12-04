import { signUp } from "@/api/auth.api";
import { RegisterSchema } from "@/schema/auth.schema";
import { TSignUp } from "@/types/auth.types";
import { customer } from "@/types/enum.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../ui/input.ui";
import Button from "../ui/button.ui";

const SignUpForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSignUp>({
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      phone: "",
    },
    resolver: yupResolver(RegisterSchema),
    mode: "all",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: signUp,
    onSuccess: (response) => {
      toast.success(response?.message ?? "Register Successfully");
      router.replace("/login");
    },
    onError: (error) => {
      toast.error(error?.message ?? "Register failed");
    },
  });

  const onSubmit = (data: TSignUp) => {
    console.log("SignUp submitted", data);
    mutate(data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
      <Input
        register={register}
        name="full_name"
        id="full_name"
        label="Full Name"
        required
        type="text"
        placeholder="ram shah"
        error={errors?.full_name?.message}
      />

      <Input
        register={register}
        id="email"
        name="email"
        label="Email"
        placeholder="ram@gmail.com"
        type="email"
        required
        error={errors?.email?.message}
      />

      <Input
        register={register}
        id="password"
        name="password"
        label="Password"
        type="password"
        required
        placeholder="enter your password"
        error={errors?.password?.message}
      />

      <Input
        register={register}
        id="phone"
        name="phone"
        required
        placeholder="981028382"
        label="Phone"
        type="text"
        error={errors?.phone?.message}
      />
      <div>
        <Button
          disabled={isPending}
          label={isPending ? "Signing Up.." : "SignUp"}
          type="submit"
        />
      </div>
    </form>
  );
};

export default SignUpForm;
