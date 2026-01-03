"use client";
import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import ErrorText from "@/components/ErrorText";
import OtpField from "@/components/OtpField";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import { useForm, Controller } from "react-hook-form";

interface FormValues {
  otp: string;
}

const Page: FC = () => {
  const router = useRouter();
  const [canResend, setCanResend] = useState(false);
  const {
    handleSubmit,
    control,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      otp: "",
    },
  });

  return (
    <AuthComponentWrapper>
      <div>
        <h4 className="text-2xl capitalize">OTP</h4>
        <span>Enter your 6 digit OTP</span>
      </div>

      <form className="flex flex-col items-center justify-between gap-4 space-y-2 pb-[1.5rem] sm:pb-0">
        <div className="my-10 text-left">
          <Controller
            name="otp"
            control={control}
            rules={{
              required: "OTP is required",
              pattern: {
                value: /^\d{6}$/,
                message: "OTP must be exactly 6 digits",
              },
            }}
            render={({ field }) => (
              <OtpField
                value={field.value || ""}
                onChange={(value) => {
                  field.onChange(value);
                  clearErrors("otp");
                }}
                numInputs={6}
              />
            )}
          />

          {errors.otp && <ErrorText>{errors.otp.message}</ErrorText>}
        </div>
        <div className="w-full">
          <Button
            type="submit"
            variant="submit"
            className="mt-[6rem] !w-full rounded-md text-white sm:mt-0"
          >
            Verify
          </Button>
        </div>

        <div className="text-center">
          {canResend ? (
            <button type="button" className="text-blue-500">
              Resend code
            </button>
          ) : (
            <>
              <p className="">Didnt receive the code? </p>
              <span className="text-custom_blue">Resend code in </span>
            </>
          )}
        </div>
      </form>
    </AuthComponentWrapper>
  );
};

export default Page;
