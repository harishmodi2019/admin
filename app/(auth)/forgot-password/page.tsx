"use client";
import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import ErrorText from "@/components/ErrorText";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useForm } from "react-hook-form";

import { useDispatch } from "react-redux";

interface FormValues {
  email: string;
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

  return (
    <AuthComponentWrapper>
      <div>
        <h4 className="text-2xl font-bold capitalize">Reset Your Password</h4>
        <span>Forgot your password? Link will be send to your email.</span>
      </div>
      <form className="flex flex-col items-center justify-between gap-4 space-y-2">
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
        <div className="w-full">
          <Button
            type="submit"
            variant="submit"
            className="mt-[8rem] !w-full rounded-md bg-[#6584F6] text-white sm:mt-0 sm:bg-[#4E6EE2]"
          >
            Continue
          </Button>
        </div>

        <Link href="/login" className="text-sm">
          Back To Login Screen
        </Link>
      </form>
    </AuthComponentWrapper>
  );
};

export default Page;
