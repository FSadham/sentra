import { toast } from "react-toastify";

export const showSucess = (message, navigate, path) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 3000,
    onClose: () => path && navigate(path),
  });
};
export const showError = (message) => {
  toast.error(message);
};
export const showWarning = (message) => {
  toast.warning(message);
};

export const showInfo = (message) => {
  toast.info(message);
};
