import AppRoutes from "./routes/AppRoutes.jsx";
import ToastProvider from "./components/common/ToastProvider.jsx";

const App = () => {
  return (
    <>
      <ToastProvider />
      <AppRoutes />
    </>
  );
};

export default App;
