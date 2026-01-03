"use client";
import { cn } from "@/utils/Utils";
import React, {
  ChangeEvent,
  FC,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

interface OtpFieldProps {
  value?: string;
  onChange: (value: string) => void;
  numInputs?: number;
  onChangeRegex?: RegExp;
  labelText?: string;
  className?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  separator?: React.ReactNode;
  isTypeNumber?: boolean;
  hasError?: boolean;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

const generateDefaultValues = (
  length: number,
  inputValues: string[],
): string[] => {
  if (length < 1) return [];
  return Array.from({ length }, (_, i) => inputValues[i] || "");
};

const isValid = (regex: RegExp, value: string): boolean => regex.test(value);

const focusOnNextInput = (
  newValues: string[],
  currentValues: string[],
  setFocusInput: React.Dispatch<React.SetStateAction<number | null>>,
) => {
  for (let i = 0; i < newValues.length; i++) {
    const element = newValues[i];
    if (!element || i === currentValues.length - 1) {
      setFocusInput(i);
      break;
    }
  }
};

const OtpField: FC<OtpFieldProps> = ({
  value = "",
  onChange,
  numInputs = 6,
  onChangeRegex,
  labelText = "Enter verification code",
  className = "",
  autoFocus = true,
  separator,
  hasError = true,
  inputProps,
}) => {
  const defaultValues = generateDefaultValues(numInputs, value.split(""));
  const [values, setValues] = useState<string[]>(defaultValues);
  const [focusInput, setFocusInput] = useState<number | null>(
    autoFocus ? 0 : null,
  );
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    setValues(defaultValues);
  }, [value, numInputs]);

  useEffect(() => {
    if (focusInput !== null) {
      const input = inputRefs.current[focusInput];
      input?.focus();
    }
  }, [focusInput]);

  const handleChange = (inputValue: string, index: number) => {
    if (onChangeRegex && !isValid(onChangeRegex, inputValue)) return;

    const newValues = [...values];

    let j = 0;
    values.forEach((element, i) => {
      const isNewValuesAndAnyEmptyInput = !element && !!inputValue;
      const isActionRemoveInputValue = !!element && index === i && !inputValue;

      if (isNewValuesAndAnyEmptyInput) {
        newValues[i] = inputValue.split("")[!values[index] ? j : j + 1] || "";
        j++;
      } else if (isActionRemoveInputValue) {
        newValues[i] = "";
      }
    });

    if (inputValue) {
      focusOnNextInput(newValues, values, setFocusInput);
    }

    setValues(newValues);
    onChange(newValues.join(""));
  };

  const onKeyPressed = (key: string, index: number) => {
    switch (key) {
      case "ArrowLeft":
        return setFocusInput(index - 1);
      case "ArrowRight":
        return setFocusInput(index + 1);
      default:
        return;
    }
  };

  return (
    <div
      className={cn(
        "otp-field flex space-x-2",
        { "border-red-500": hasError },
        className,
      )}
    >
      {values?.map((element, index) => {
        return (
          <div key={index} className="flex items-center">
            <input
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="number"
              value={element}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleChange(e.target.value, index)
              }
              aria-label={labelText}
              aria-required="true"
              autoComplete={index === 0 ? "on" : "off"}
              onKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
                onKeyPressed(e.key, index)
              }
              className="h-12 w-[2.5rem] rounded-md border border-softGrey text-center focus:outline-none focus:ring max-sm:bg-primary max-sm:text-white sm:bg-white sm:text-black md:w-12"
              {...inputProps}
            />
            {index !== values.length - 1 && separator && separator}
          </div>
        );
      })}
    </div>
  );
};

export default OtpField;
