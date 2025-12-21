import { Box, Modal, Typography } from "@mui/material";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

interface Props {
  open: boolean;
  onClose: () => void;
  message?: string;
  isSuccess?: boolean;
}

export const AppModal = ({ open, onClose, message = "¡Operación exitosa!",isSuccess }: Props) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="success-modal-title"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          backgroundColor: 'white',
          borderRadius: 2,
          padding: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          minWidth: 300,
          maxWidth: 400,
          outline: 'none',
        }}
      >
        {isSuccess ?<CheckCircleOutlineIcon 
          sx={{ 
            fontSize: 64, 
            color: '#4caf50' 
          }} 
        />:
        <ErrorOutlineIcon
          sx={{
            fontSize: 64,
            color: '#f44336'
          }}
        />  
        }
        <Typography 
          id="success-modal-title" 
          variant="h5" 
          component="h2"
          textAlign="center"
          color="primary"
        >
          {message}
        </Typography>
      </Box>
    </Modal>
  );
};
