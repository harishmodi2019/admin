"use client";

import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import ErrorText from "@/components/ErrorText";
import OtpField from "@/components/OtpField";
import Button from "@/components/ui/Button";
import { setCurrentUser, tempEmail } from "@/redux/features/userSlice";

import showToast from "@/utils/toastUtils";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

interface FormValues {
  otp: string;
}

const Page: FC = () => {
  const dispatch = useDispatch();

  const router = useRouter();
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

  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let countdown: NodeJS.Timeout;
    if (timer > 0) {
      countdown = setTimeout(() => setTimer((prev) => prev - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => clearTimeout(countdown);
  }, [timer]);

  const handleResendCode = () => {};

  const onSubmit = (data: FormValues) => {
    if (data.otp.length !== 6) {
      setError("otp", { message: "OTP must be 6 digits long" });
      return;
    }

    clearErrors("otp");
  };

  return (
    <AuthComponentWrapper>
      <div>
        <h4 className="text-2xl capitalize">Reset your password</h4>
        <span>Enter your 6 digit OTP in order to reset</span>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col items-center justify-between gap-4 space-y-2 pb-[1.5rem] sm:pb-0"
      >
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
            <button
              type="button"
              onClick={() => handleResendCode()}
              className="text-blue-500"
            >
              Resend code
            </button>
          ) : (
            <>
              <p className="">Didnt receive the code? </p>
              <span className="text-custom_blue">Resend code in {timer}s</span>
            </>
          )}
        </div>
      </form>
    </AuthComponentWrapper>
  );
};

export default Page;
