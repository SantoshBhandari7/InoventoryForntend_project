"use client";
import SignUpForm from "@/components/common/form/sign-up.form";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BiArrowBack } from "react-icons/bi";

const SignUpPage = () => {
  const queryClient = new QueryClient();
  const router = useRouter();
  return (
    <main className="min-h-screen flex justify-center items-center">
      <section className="w-100 min-h-full border rounded-md px-6 py-3 ">
        <div className="text-center flex flex-col gap-1 mb-4">
          <h1 className="text-lg font-bold text-blue-600 tracking-wider">
            SignUp
          </h1>
          <p className="text-sm font-normal text-gray-500">
            Welcome to our website
          </p>
        </div>
        <QueryClientProvider client={queryClient}>
          <SignUpForm />
        </QueryClientProvider>

        <p className="text-center flex gap-1  justify-center pt-2">
          You have an already Account?
          <Link href={"/link"}>
            <span className="text-blue-500">Login</span>
          </Link>
        </p>
        <button
          onClick={() => router.push("/")}
          className="flex gap-1 justify-center items-center text-red-400 hover:cursor-pointer px-20 py-1"
        >
          <BiArrowBack size={20} /> Go Back To Home
        </button>
      </section>
    </main>
  );
};

export default SignUpPage;
