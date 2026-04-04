import { useState } from "react";
import { AuthForm } from "../features/auth-form";
import "./styles/index.css";
import { Items } from "@pages/items";
import { TOKEN } from "../constants/local-storage-keys";

function App() {
  const [isAuth, setIsAuth] = useState(() => {
    return sessionStorage.getItem(TOKEN) || !!localStorage.getItem(TOKEN);
  });

  if (!isAuth) {
    return <AuthForm onSuccess={() => setIsAuth(true)} />;
  }

  return <Items />;
}

export default App;
