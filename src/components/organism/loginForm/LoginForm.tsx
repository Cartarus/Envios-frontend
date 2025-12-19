// components/organisms/LoginForm/LoginForm.tsx
import { useState } from 'react'
import { Box, Paper } from '@mui/material'

import { PasswordInput } from '@/components/atoms/PasswordInput/PasswordInput'
import { PrimaryButton } from '@/components/atoms/PrimaryButton/PrimaryButton'
import { LoginHeader } from '@/components/molecules/LoginHeader/LoginHeader'
import { TextInput } from '../../atoms/TextImput/TextInput';
import { AuthRedirect } from '@/components/molecules/AuthRedirect/AuthRedirect'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Login:', { email, password })
  }

  return (
    <Paper elevation={10} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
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

        <PrimaryButton type="submit">
          Iniciar Sesión
        </PrimaryButton>

        <AuthRedirect
          text="¿No tienes una cuenta?"
          linkText="Regístrate"
          to="/register"
        />
      </Box>
    </Paper>
  )
}
