import { Box, Button, Card, CardContent, Grid, Stack, Typography, useTheme } from "@mui/material";

import type { Theme } from "@mui/material/styles";
import { useAuthenticationContext } from "@context/authentication/AuthenticationContext";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const LandingPage = () => {
  const theme: Theme = useTheme();
  const { loginWithGoogle } = useAuthenticationContext();
  const location = useLocation();

  const handleLogin = () => {
    const state = location.state as { from?: { pathname: string; search?: string; hash?: string } } | null;
    const from = state?.from;

    if (!from?.pathname?.startsWith("/") || from.pathname.startsWith("//")) {
      void loginWithGoogle();
      return;
    }

    void loginWithGoogle(
      `${window.location.origin}${from.pathname}${from.search ?? ""}${from.hash ?? ""}`
    );
  };
  
  useEffect(() => {
    document.body.style.background = `url('/background.jpg') center/cover no-repeat fixed`;
    document.body.style.backgroundColor = theme.palette.background.paper;
    document.body.style.color = theme.palette.primary.light;

    return () => {
      document.body.style.background = "";
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };
  }, [theme]);

  return (
    <Grid
      container
      sx={{
        alignItems: "center",
        justifyContent: "center",
        height: "100vh"
      }}>
      <Card sx={{ padding: "10px", borderColor: "grey", border: 2 }}>
        <CardContent>
          <Stack spacing={2}>
            <Box sx={{ alignSelf: "center" }}>
              <Typography variant="h5">The Needle Drop</Typography>
            </Box>
            
            <Box>
              <Typography>A small social website where you can keep track of your vinyl collection.</Typography>
              <Typography>This is in active development and will be changing frequently.</Typography>
            </Box>
            
            <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
              <Button variant="contained" color="primary" onClick={handleLogin}>
                Login
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default LandingPage;