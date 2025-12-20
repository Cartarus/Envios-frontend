import { PasswordInput } from "@/components/atoms/PasswordInput/PasswordInput";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { TextInput } from "@/components/atoms/TextImput/TextInput";
import { AuthRedirect } from "@/components/molecules/AuthRedirect/AuthRedirect";
import { LoginHeader } from "@/components/molecules/LoginHeader/LoginHeader";
import { useRegisterMutation } from "@/store/api/authApi";
import { Box, Paper } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const RegisterForm = () => {
  const navigate = useNavigate();
  const [register, { isLoading, isError, error }] = useRegisterMutation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showMessageSuccess, setShowMessageSuccess] = useState(false);

  const handleChange = (field: keyof typeof formData) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await register(formData).unwrap();
    if (result.success) {
      setShowMessageSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }
  };

  return (
    <Paper elevation={10} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
      <LoginHeader textHeader="Ingresa tus datos para registrarte" />

      {showMessageSuccess ? (
        <Box textAlign="center" color="success.main">
          Usuario registrado con éxito. Redirigiendo al inicio de sesión...
        </Box>
      ) : (
        <Box component="form" onSubmit={handleSubmit}>
          <TextInput
            label="Nombre"
            type="text"
            value={formData.name}
            onChange={handleChange("name")}
            autoFocus
          />

          <TextInput
            label="Correo electrónico"
            type="email"
            value={formData.email}
            onChange={handleChange("email")}
            autoComplete="email"
          />

          <PasswordInput
            label="Contraseña"
            value={formData.password}
            onChange={handleChange("password")}
          />

          <PrimaryButton type="submit" disabled={isLoading}>
            Registrarse {isLoading && "..."}
          </PrimaryButton>

          {isError && error && (
            <Box color="error.main" textAlign="center">
              {error.toString()}
            </Box>
          )}

          <AuthRedirect
            text="¿Ya tienes una cuenta?"
            linkText="Inicia sesión"
            to="/login"
          />
        </Box>
      )}
    </Paper>
  );
};
