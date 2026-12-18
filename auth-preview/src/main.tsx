import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "../../css/styles.css";
import "./styles.css";
import { AuthLayout } from "./components/AuthLayout";
import { AuthForm } from "./components/AuthForm";
import { AccountPage } from "./components/AccountPage";
import { LogoutPage } from "./components/LogoutPage";

function App() {
  return (
    <BrowserRouter basename="/auth-preview">
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<AuthForm key="login" mode="login" />} />
          <Route path="/signup" element={<AuthForm key="signup" mode="signup" />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Missing React root element");

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

if (import.meta.hot) import.meta.hot.dispose(() => root.unmount());
