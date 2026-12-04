"use client";
import { login } from "@/api/auth.api";
import { LoginSchema } from "@/schema/auth.schema";
import { TLogin } from "@/types/auth.types";
import { admin, customer, wholesaler } from "@/types/enum.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../ui/input.ui";
import Button from "../ui/button.ui";

const LoginForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLogin>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: yupResolver(LoginSchema),
    mode: "all",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      console.log("login mutation on success", response);
      toast.success(response?.message ?? "login Successfully");
      if (customer.includes(response.data?.data?.role)) {
        router.replace("/");
      } else if (wholesaler.includes(response.data?.data?.role)) {
        router.replace("/wholesaler");
      } else {
        router.replace("/admin");
      }
    },
    onError: (error) => {
      console.log("error on login mutation", error);
    },
  });

  const onSubmit = (data: TLogin) => {
    console.log("login submitted", data);
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 ">
      <Input
        register={register}
        name="email"
        required
        label="Email"
        id="email"
        placeholder="ram@gmail.com"
        type="email"
        error={errors?.email?.message}
      />
      <Input
        register={register}
        name="password"
        id="password"
        type="password"
        required
        label="Password"
        placeholder="Enter your password"
        error={errors?.password?.message}
      />
      <div>
        <Button
          type="submit"
          disabled={isPending}
          label={isPending ? "Logging in.." : "Login"}
        />
      </div>
    </form>
  );
};

export default LoginForm;
