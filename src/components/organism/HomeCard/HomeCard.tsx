import { Card, CardContent } from '@mui/material'
import { useAppSelector } from '@/store/hooks'

import { Title } from '@/components/atoms/Title/Title'
import { UserInfo } from '@/components/molecules/UserInfo/UserInfo'

export const HomeCard = () => {
  const { user } = useAppSelector((state) => state.auth)

  return (
    <Card elevation={3}>
      <CardContent sx={{ textAlign: 'center', py: 6 }}>
        <Title>¡Bienvenido!</Title>

        {user && <UserInfo name={user.name} email={user.email} />}
      </CardContent>
    </Card>
  )
}
