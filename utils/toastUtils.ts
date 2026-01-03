import toast from "react-hot-toast";

const showToast = (
  message: string,
  type: "success" | "error" | "loading" = "success",
) => {
  toast.dismiss(); // Dismiss all active toasts
  toast[type](message);
};

export default showToast;
