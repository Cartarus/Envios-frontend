import { PasswordInput } from "@/components/atoms/PasswordInput/PasswordInput"
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton"
import { TextInput } from "@/components/atoms/TextImput/TextInput"
import { AuthRedirect } from "@/components/molecules/AuthRedirect/AuthRedirect"
import { LoginHeader } from "@/components/molecules/LoginHeader/LoginHeader"
import { Box, Paper } from "@mui/material"
import { useState } from "react"

export const RegisterForm = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = (field: keyof typeof formData) => (value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Register:', formData)
  }
  return (
    <Paper elevation={10} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
      <LoginHeader textHeader="Ingresa tus datos para registrarte"/>

      <Box component="form" onSubmit={handleSubmit}>
        <TextInput
          label="Nombre"
          type="text"
          value={formData.name}
          onChange={handleChange('name')}
          autoFocus
        />

        <TextInput
          label="Correo electrónico"
          type="email"
          value={formData.email}
          onChange={handleChange('email')}
          autoComplete="email"
        />

        <PasswordInput
          label="Contraseña"
          value={formData.password}
          onChange={handleChange('password')}
        />

        <PrimaryButton type="submit">
            Registrarse
        </PrimaryButton>

        <AuthRedirect
          text="¿Ya tienes una cuenta?"
          linkText="Inicia sesión"
          to="/login"
        />
      </Box>
    </Paper>
  )
}
