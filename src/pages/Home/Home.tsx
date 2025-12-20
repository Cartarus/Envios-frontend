import { Container } from '@mui/material'
import { HomeCard } from '@/components/organism/HomeCard/HomeCard'

export const Home = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <HomeCard />
    </Container>
  )
}
