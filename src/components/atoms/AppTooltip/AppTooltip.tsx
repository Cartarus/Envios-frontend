import { Tooltip } from "@mui/material"
import InfoOutlineIcon from '@mui/icons-material/InfoOutline';


export const AppTooltip = ({message}: {message: string}) => {
  return (
    <Tooltip 
              title={message}
              arrow
              placement="top"
            >
              <InfoOutlineIcon 
                sx={{ 
                  fontSize: 16, 
                  verticalAlign: 'middle', 
                  marginLeft: 0.5, 
                  color: 'gray', 
                  cursor: 'pointer' 
                }} 
              />
            </Tooltip>  
  )
}
