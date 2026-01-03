"use client";

import AuthComponentWrapper from "@/components/AuthComponentWrapper";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { FC } from "react";

const PendingApprovalPage: FC = () => {
  const router = useRouter();

  return (
    <AuthComponentWrapper>
      <div className="flex flex-col items-center justify-center gap-2 text-center">
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="38"
            fill="none"
            viewBox="0 0 32 38"
          >
            <path
              fill="#4E6EE2"
              d="M15.997.038 0 9.295v18.513l15.997 9.256 15.998-9.256V9.295zm6.967 24.437c0 .607-.495 1.102-1.102 1.102h-8.913a1.103 1.103 0 0 1-1.101-1.102h-1.72a1.103 1.103 0 0 1-1.103-1.102V12.74c0-.607.495-1.102 1.102-1.102H20.76c.607 0 1.102.495 1.102 1.102v1.72c.607 0 1.102.495 1.102 1.102z"
            ></path>
            <path
              fill="#4E6EE2"
              d="M20.76 12.665H10.122a.073.073 0 0 0-.075.075v10.633c0 .043.032.075.075.075h10.633a.073.073 0 0 0 .075-.075V12.74c.005-.043-.027-.075-.07-.075m-1.435 2.897h-6.418v5.908h-1.285v-7.187h7.703z"
            ></path>
          </svg>
        </div>

        <div className="space-y-32 text-center">
          <p className="text-gray-700 text-xl">
            Please wait for an administrator to review your account request.
          </p>

          <p className="text-base text-gray">
            Once your account is approved, you will receive a notification via
            email.
          </p>
        </div>
        <Button
          onClick={() => {
            router.push("/login");
          }}
          variant="submit"
          className="!w-full max-w-xs rounded-md text-white"
        >
          Go back to login
        </Button>
      </div>
    </AuthComponentWrapper>
  );
};

export default PendingApprovalPage;
