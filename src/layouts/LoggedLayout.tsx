import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  AppBar,
  Toolbar,
  Avatar,
  Divider,
} from "@mui/material";
import {
  Logout as LogoutIcon,
  LocalShipping as ShippingIcon,
  RequestQuote as QuoteIcon,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout, setSessionExpired } from "@/store/slices/auth.slice";
import { useEffect } from "react";
import { AppModal } from "@/components/atoms/AppModal/AppModal";

export const LoggedLayout = () => {
  const user = useAppSelector((state) => state.auth.user);
  const sessionExpired = useAppSelector((state) => state.auth.sessionExpired);
  const name = user ? user.name : "Usuario";
  const email = user ? user.email : "";
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (sessionExpired) {
      // El modal se mostrará automáticamente
    }
  }, [sessionExpired]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleSessionExpiredClose = () => {
    dispatch(setSessionExpired(false));
    dispatch(logout());
    navigate("/login");
  };

  const menuItems = [
    { text: "Cotizar envio", icon: <QuoteIcon />, path: "/quote" },
    { text: "Mis envios", icon: <ShippingIcon />, path: "/shippings" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <Box display="flex" height="100vh" bgcolor="#f5f7fa">
      {/* Sidebar */}
      <Box
        width={300}
        bgcolor="#1a1f36"
        color="white"
        display="flex"
        flexDirection="column"
        boxShadow="4px 0 12px rgba(0,0,0,0.1)"
      >
        {/* Logo */}
        <Box p={3} display="flex" alignItems="center" gap={1.5}>
          <ShippingIcon sx={{ fontSize: 32, color: "#5b8def" }} />
          <Typography variant="h5" fontWeight={700} color="white">
            Sistema de Envios
          </Typography>
        </Box>

        <Divider sx={{ bgcolor: "rgba(255,255,255,0.1)", mx: 2 }} />

        {/* Navigation Menu */}
        <Box flex={1} mt={2}>
          <List sx={{ px: 1.5 }}>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  selected={isActive(item.path)}
                  sx={{
                    borderRadius: 2,
                    py: 1.5,
                    "&.Mui-selected": {
                      bgcolor: "#5b8def",
                      "&:hover": {
                        bgcolor: "#4a7de8",
                      },
                    },
                    "&:hover": {
                      bgcolor: "rgba(91,141,239,0.15)",
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontWeight: isActive(item.path) ? 600 : 400,
                      fontSize: "0.95rem",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* User Section */}
        <Box p={2} borderTop="1px solid rgba(255,255,255,0.1)">
          <Box display="flex" alignItems="center" gap={1.5} mb={1}>
            <Avatar sx={{ bgcolor: "#5b8def", width: 36, height: 36 }}>
              U
            </Avatar>
            <Box flex={1}>
              <Typography variant="body2" fontWeight={600}>
                {name}
              </Typography>
              <Typography variant="caption" color="rgba(255,255,255,0.7)">
                {email}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Main Content Area */}
      <Box flex={1} display="flex" flexDirection="column">
        {/* Header */}
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "white",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <Toolbar sx={{ justifyContent: "flex-end" }}>
            <IconButton
              onClick={handleLogout}
              sx={{
                bgcolor: "#fee2e2",
                color: "#dc2626",
                "&:hover": {
                  bgcolor: "#fecaca",
                },
                borderRadius: 2,
                px: 2,
                gap: 1,
              }}
            >
              <LogoutIcon fontSize="small" />
              <Typography variant="body2" fontWeight={600}>
                Cerrar sesión
              </Typography>
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Content */}
        <Box
          component="main"
          p={4}
          flex={1}
          sx={{
            overflowY: "auto",
            bgcolor: "#f5f7fa",
          }}
        >
          <Outlet />
        </Box>
      </Box>

      <AppModal
        open={sessionExpired}
        onClose={handleSessionExpiredClose}
        message="Tu sesión ha expirado. Por favor, inicia sesión nuevamente."
        isSuccess={false}
      />
    </Box>
  );
};
