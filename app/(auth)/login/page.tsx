"use client";
import LoginForm from "@/components/common/form/login.form";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { BiArrowBack } from "react-icons/bi";

const LoginPage = () => {
  const router = useRouter();
  const queryClient = new QueryClient();
  return (
    <main className="min-h-screen flex justify-center items-center ">
      <section className="min-h-80 w-100 border rounded-lg px-6 py-2">
        <div className="text-center flex flex-col gap-1">
          <h1 className="text-lg font-bold text-blue-500 tracking-wider">
            Login
          </h1>
          <p className="text-md font-normal text-gray-500">Welcome Back</p>
        </div>
        <QueryClientProvider client={queryClient}>
          <LoginForm />
        </QueryClientProvider>
        <div className="text-center">
          <Link href={"/forgot-password"}>
            <p className="text-sm text-blue-500 mt-2">forgot password?</p>
          </Link>
          <p className="text-sm pt-2font-normal flex flex-row   justify-center gap-1">
            Don't have an Account?
            <Link href={"/sign-up"}>
              <span className="text-md font-serif text-blue-500">SignUp</span>
            </Link>
          </p>

          <button
            onClick={() => router.push("/")}
            className="flex gap-1 justify-center items-center text-red-400 hover:cursor-pointer px-20 py-2"
          >
            <BiArrowBack size={20} /> Go Back To Home
          </button>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
