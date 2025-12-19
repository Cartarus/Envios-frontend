// pages/Login/Login.tsx
import { LoginForm } from '@/components/organism/loginForm/LoginForm'
import { Container, Box } from '@mui/material'

export default function Login() {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <LoginForm />
      </Box>
    </Container>
  )
}
