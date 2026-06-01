import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";

import { AuthContext } from "./context/AuthContext";
import { useFakeLogin } from "./hooks/useFakeLogin";

const Root = () => {
  const auth = useFakeLogin();

  return (
    <AuthContext.Provider value={auth}>
      <App />
    </AuthContext.Provider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <Root />
);