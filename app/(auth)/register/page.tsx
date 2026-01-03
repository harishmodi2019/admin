"use client";

import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import ErrorText from "@/components/ErrorText";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import { setTempEmail } from "@/redux/features/userSlice";
import showToast from "@/utils/toastUtils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";

interface FormValues {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
  institute: number | null;
  location: string;
  admin: boolean;
  agreeToTerms: boolean;
}

const Page: FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    clearErrors,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      full_name: "",
      institute: null,
      email: "",
      password: "",
      confirm_password: "",
      location: "",
      admin: false,
      agreeToTerms: false,
    },
  });

  const onSubmit = (data: FormValues) => {};

  return (
    <AuthComponentWrapper>
      <div>
        <h4 className="text-2xl capitalize">Signup</h4>
        <span>to get started</span>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col items-center justify-between space-y-4"
      >
        <FormField>
          <Input
            variant="auth"
            placeholder="Full Name"
            {...register("full_name", {
              required: "Full name is required",
            })}
          />
          {errors.full_name && (
            <ErrorText>{errors.full_name.message}</ErrorText>
          )}
        </FormField>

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
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
        </FormField>

        <FormField>
          <Input
            variant="auth"
            placeholder="Confirm Password"
            type={showPassword ? "text" : "password"}
            {...register("confirm_password", {
              required: "Confirm Password is required",
              validate: (value) =>
                value === watch("password") || "Passwords do not match",
            })}
          />
          {errors.confirm_password && (
            <ErrorText>{errors.confirm_password.message}</ErrorText>
          )}
          <div
            className="absolute right-3 top-3 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={20} />
            ) : (
              <AiOutlineEye size={20} />
            )}
          </div>
        </FormField>

        <div className="w-full">
          <Button
            type="button"
            variant="submit"
            className="mt-8 !w-full rounded-md text-white"
          >
            Continue
          </Button>
        </div>

        <FormField>
          <label className="flex items-center gap-2 text-xs sm:text-base">
            <input
              type="checkbox"
              {...register("agreeToTerms", {
                required: "You must agree to the terms and conditions",
              })}
            />
            Agree to Our{" "}
            <Link href="/terms-and-conditions" className="text-blue-600">
              (Terms and Condition)
            </Link>
          </label>
          {errors.agreeToTerms && (
            <ErrorText>{errors.agreeToTerms.message}</ErrorText>
          )}
        </FormField>

        <div className="flex w-full items-center justify-center gap-4">
          <Button
            type="button"
            variant="outline"
            className="!w-full rounded-md"
          >
            Back
          </Button>
          <Button
            type="submit"
            variant="submit"
            className="!w-full rounded-md text-white"
          >
            Continue
          </Button>
        </div>

        <Link href="/login" className="text-sm">
          Already registered? <span className="font-semibold">Login</span>
        </Link>
      </form>
    </AuthComponentWrapper>
  );
};

export default Page;
