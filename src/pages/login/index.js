import { Box, Button, Paper, TextField, Typography } from "@mui/material";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Link from "next/link";


export default function Login() {

    return (
        <>
            <Navbar />

            <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#f5f7ff", px: 2 }}>
                
                <Paper elevation={4} sx={{ width: "100%", maxWidth: "420px", p: 5, borderRadius: "24px" }}>
        
                    <Typography variant="h4" sx={{ textAlign: "center", fontWeight: "bold", color: "#5b78d6", mb: 1 }}>
                        LogIn
                    </Typography>

                    <Typography sx={{ textAlign: "center", color: "gray", mb: 4 }}>
                        Login your account
                    </Typography>

                    <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

                        <TextField label="Email" type="email" variant="outlined" fullWidth />

                        <TextField label="Password" type="password" variant="outlined" fullWidth />

                        <Button variant="contained" fullWidth sx={{ backgroundColor: "#5b78d6", py: 1.5, borderRadius: "12px", fontWeight: "bold", fontSize: "16px", textTransform: "none", "&:hover": { backgroundColor: "#4a67c5" } }}>
                            Login Now
                        </Button>
        
                    </Box>

                    <Typography sx={{ textAlign: "center", color: "gray", mt: 2 }}>

                        Don't have an account{" "}
                        <Link href="/signup" style={{ color: "black", fontWeight: "bold" }}>
                            Signup
                        </Link>

                    </Typography>
      
                </Paper>
    
            </Box>
    
            <Footer />
        </>
    );

}
