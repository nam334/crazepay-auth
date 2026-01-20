import "./App.css";
import AuthFlow from "./features/auth/pages/AuthFlow";
import AuthLayout from "./layouts/AuthLayout";

function App() {
  return (
    <>
      <AuthLayout>
        <AuthFlow />
      </AuthLayout>
    </>
  );
}

export default App;
