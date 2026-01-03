"use client";
import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import ErrorText from "@/components/ErrorText";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";

import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
interface FormValues {
  password: string;
  confirm_password: string;
}

interface PageProps {}

const Page: FC<PageProps> = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm<FormValues>();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordValue = watch("password");

  return (
    <AuthComponentWrapper>
      <div>
        <h4 className="text-2xl capitalize">Reset Your Password</h4>
        <span>Enter your new password</span>
      </div>
      <form className="flex flex-col items-center justify-between gap-4 space-y-2">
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
          <div
            className="absolute right-3 top-0 cursor-pointer sm:top-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={20} />
            ) : (
              <AiOutlineEye size={20} />
            )}
          </div>
          {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
        </FormField>

        <FormField>
          <Input
            variant="auth"
            placeholder="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            {...register("confirm_password", {
              required: "Confirm Password is required",
              validate: (value) =>
                value === passwordValue || "Passwords do not match",
            })}
          />
          <div
            className="absolute right-3 top-0 cursor-pointer sm:top-3"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? (
              <AiOutlineEyeInvisible size={20} />
            ) : (
              <AiOutlineEye size={20} />
            )}
          </div>
          {errors.confirm_password && (
            <ErrorText>{errors.confirm_password.message}</ErrorText>
          )}
        </FormField>
        <div className="w-full">
          <Button
            type="submit"
            variant="submit"
            className="mt-[8rem] !w-full rounded-md text-white sm:mt-0"
          >
            Update Password
          </Button>
        </div>
      </form>
    </AuthComponentWrapper>
  );
};

export default Page;
