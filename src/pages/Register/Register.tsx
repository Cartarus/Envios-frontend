import { RegisterForm } from "@/components/organism/RegisterForm/RegisterForm"
import { Box, Container } from "@mui/material"

export const Register = () => {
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
        <RegisterForm/>
      </Box>
    </Container>
  )
}
