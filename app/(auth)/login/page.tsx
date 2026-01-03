"use client";
import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import ErrorText from "@/components/ErrorText";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";

import showToast from "@/utils/toastUtils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";

interface FormValues {
  email: string;
  password: string;
}

interface PageProps {}

const Page: FC<PageProps> = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data: FormValues) => {};

  return (
    <AuthComponentWrapper>
      <div>
        <h4 className="font-poppins text-2xl font-semibold capitalize">
          login
        </h4>
        <span className="font-plusJakarta text-[20px] font-normal sm:font-poppins">
          to get started
        </span>
      </div>
      <form
        className="flex flex-col items-center justify-between gap-4 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <FormField>
          <Input
            variant="auth"
            placeholder="example@gmail.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
        </FormField>

        <FormField>
          <Input
            variant="auth"
            placeholder="password"
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          <div
            className="absolute right-3 top-0 cursor-pointer sm:top-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={20} className="text-black" />
            ) : (
              <AiOutlineEye size={20} className="text-white sm:text-black" />
            )}
          </div>
          {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
        </FormField>

        <Link
          href="/forgot-password"
          className="w-full font-plusJakarta text-sm"
        >
          Forgot Password?
        </Link>

        <div className="w-full">
          <Button
            type="submit"
            variant="submit"
            className="mt-24 !w-full rounded-md text-white sm:mt-0"
          >
            Continue
          </Button>
        </div>

        <Link
          href="/register"
          className="font-plusJakarta text-sm sm:font-poppins"
        >
          New User?{" "}
          <span className="font-plusJakarta font-semibold sm:font-poppins">
            Register
          </span>
        </Link>
      </form>
    </AuthComponentWrapper>
  );
};

export default Page;
