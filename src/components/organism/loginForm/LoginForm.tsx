// components/organisms/LoginForm/LoginForm.tsx
import { useState } from "react";
import { Box, Paper } from "@mui/material";

import { PasswordInput } from "@/components/atoms/PasswordInput/PasswordInput";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { LoginHeader } from "@/components/molecules/LoginHeader/LoginHeader";
import { TextInput } from "../../atoms/TextImput/TextInput";
import { AuthRedirect } from "@/components/molecules/AuthRedirect/AuthRedirect";
import { useLoginMutation } from "@/store/api/authApi";
import { useAppDispatch } from "@/store/hooks";
import { setToken } from "@/store/slices/auth.slice";
import { useNavigate } from "react-router-dom";

export function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, { isLoading, isError }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await login({ email, password }).unwrap();
    if (result.success) {
      // Dispatch an action to store user info and token
      dispatch(setToken({ token: result.token, user: result.user }));
      navigate("/home");

    }
  };

  return (
    <Paper elevation={10} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
      <LoginHeader textHeader="'ingresa tus credenciales para continuar'" />

      <Box component="form" onSubmit={handleSubmit}>
        <TextInput
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          autoFocus
        />

        <PasswordInput
          label="Contraseña"
          value={password}
          onChange={setPassword}
        />

        <PrimaryButton type="submit" disabled={isLoading}>
          Iniciar Sesión {isLoading && "..."}
        </PrimaryButton>

        {isError && (
          <Box color="error.main" textAlign="center">
            Error al iniciar sesión. Por favor, verifica tus credenciales.
          </Box>
        )}

        <AuthRedirect
          text="¿No tienes una cuenta?"
          linkText="Regístrate"
          to="/register"
        />
      </Box>
    </Paper>
  );
}
