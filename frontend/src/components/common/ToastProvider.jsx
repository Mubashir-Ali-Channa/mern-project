import { Toaster } from "react-hot-toast";

const ToastProvider = () => (
  <Toaster
    position="top-right"
    toastOptions={{
      duration: 2500,
      style: { borderRadius: "12px" }
    }}
  />
);

export default ToastProvider;
