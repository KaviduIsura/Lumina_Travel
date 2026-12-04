import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  ThemeProvider,
  CssBaseline
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { adminTheme } from "../../theme/adminTheme";

const DRAWER_WIDTH = 260;

export const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/admin" },
    { text: "Knowledge Base", icon: <LibraryBooksIcon />, path: "/admin/knowledge-base" },
  ];

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar sx={{ justifyContent: "center" }}>
        <Typography variant="h6" fontWeight={700}>
          Lumina Travel Admin
        </Typography>
      </Toolbar>

      <Divider />

      <List sx={{ px: 2, py: 2 }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.text}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              sx={{
                borderRadius: 2,
                mb: 1,
                backgroundColor: active ? "rgba(255,255,255,.15)" : "transparent",
                color: active ? "#fff" : "#D8C5A5",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,.22)"
                }
              }}
            >
              <ListItemIcon
                sx={{
                  color: active ? "#fff" : "#D8C5A5",
                  minWidth: 36
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: active ? 600 : 500
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

    </Box>
  );

  return (
    <ThemeProvider theme={adminTheme}>
      <CssBaseline />

      <Box sx={{ display: "flex", height: "100vh" }}>
        {/* AppBar */}

        <AppBar
  position="fixed"
  elevation={1}
  sx={{
    width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
    ml: { sm: `${DRAWER_WIDTH}px` },
    backgroundColor: "#F8F6F0",
    color: "#102A43"
  }}
>
          
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              aria-label="Open admin navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>

            <Typography variant="h6" fontWeight={600}>
              {navItems.find((i) => i.path === location.pathname)?.text ||
                "Dashboard"}
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Sidebar */}

        <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH } }}>
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": { width: DRAWER_WIDTH }
            }}
          >
            {drawer}
          </Drawer>

          <Drawer
            variant="permanent"
            open
            sx={{
              display: { xs: "none", sm: "block" },
              "& .MuiDrawer-paper": { width: DRAWER_WIDTH }
            }}
          >
            {drawer}
          </Drawer>
        </Box>

        {/* Main */}

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, md: 4 },
            minWidth: 0,
            mt: 8,
            overflowY: "auto",
            backgroundColor: "background.default"
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
};