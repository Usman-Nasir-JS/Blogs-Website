import { useState } from 'react';

import { AppBar, Toolbar, Typography, Button, Box, IconButton, Collapse, Divider } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next/link';


const navLinks = ['Features', 'Pricing', 'Contact'];

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    
    <AppBar position="static" elevation={0} sx={{background: 'linear-gradient(135deg, #6a85e0 0%, #7b9ff5 50%, #5b8dee 100%)' }}>
    
      <Toolbar sx={{ px: { xs: 2, sm: 3, md: 4, lg: 6 }, py: 1, minHeight: { xs: '56px !important', sm: '64px !important' }, justifyContent: 'space-between', position: 'relative' }}>
    
        <Link href="/" style={{ textDecoration: "none" }}>
          <Typography sx={{ fontWeight: 800, color: "#fff", letterSpacing: 1.5, fontFamily: "'Poppins', sans-serif", fontSize: { xs: "1.1rem", md: "1.25rem", }, flexShrink: 0, }}>
            BLOGI
          </Typography>
        </Link>

        <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 4, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
        
          {navLinks.map((link) => (
        
            <Typography key={link} sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.875rem', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontWeight: 500, transition: 'color 0.2s', '&:hover': { color: '#fff' } }}>
              {link}
            </Typography>
          
          ))}
        
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>

          <Box sx={{ display: { xs: 'none', md: 'flex', lg: 'none' }, alignItems: 'center', gap: 2.5, mr: 1 }}>
            
            {navLinks.map((link) => (
              
              <Typography key={link} sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontWeight: 500, '&:hover': { color: '#fff' } }}>
                {link}
              </Typography>

            ))}

          </Box>

          <Link href={'login'}>
            <Button variant="text" sx={{ display: { xs: 'none', md: 'inline-flex' }, color: 'rgba(255,255,255,0.85)', textTransform: 'none', fontFamily: "'Poppins', sans-serif", fontSize: '0.875rem', px: 1.5, '&:hover': { color: '#fff', background: 'transparent' } }}>
              Login
            </Button>
          </Link>

          <Link href={'/signup'}>
            <Button variant="outlined" sx={{ display: { xs: 'none', md: 'inline-flex' }, color: '#fff', borderColor: 'rgba(255,255,255,0.55)', textTransform: 'none', borderRadius: '20px', px: 2.5, fontFamily: "'Poppins', sans-serif", fontSize: '0.875rem', fontWeight: 600, '&:hover': { borderColor: '#fff', background: 'rgba(255,255,255,0.12)' } }}>
              Sign up
            </Button>
          </Link>

          <IconButton onClick={() => setMenuOpen((prev) => !prev)} disableRipple sx={{ display: { xs: 'flex', md: 'none' }, color: '#fff', p: 0.5 }}>
            {menuOpen ? <CloseIcon fontSize="medium" /> : <MenuIcon fontSize="medium" />}
          </IconButton>

        </Box>
      
      </Toolbar>

      <Collapse in={menuOpen} timeout={300}>
        
        <Box sx={{ background: 'linear-gradient(180deg, #5b78d6 0%, #4f6fcc 100%)', textAlign: 'center', px: 3, pt: 1, pb: 2.5 }}>
          
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', mb: 1.5 }} />

          {navLinks.map((link) => (

            <Box key={link} onClick={() => setMenuOpen(false)} sx={{ py: 1.3, cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.08)', '&:last-of-type': { borderBottom: 'none' }, '&:hover': { '& .link-text': { color: '#fff' } } }}>
              
              <Typography className="link-text" sx={{ color: 'rgba(255,255,255,0.88)', fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '0.95rem', transition: 'color 0.2s' }}>
                {link}
              </Typography>

            </Box>

          ))}

          <Box sx={{ display: 'flex', gap: 1.5, mt: 2.5, flexDirection: { xs: 'column', sm: 'row' } }}>
            
            <Link href={'/login'}>
              <Button fullWidth variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)', textTransform: 'none', borderRadius: '22px', fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '0.9rem', py: 1, '&:hover': { background: 'rgba(255,255,255,0.1)', borderColor: '#fff' } }}>
                Login
              </Button>
            </Link>
            
            <Link href={'/signup'}>
              <Button fullWidth variant="contained" sx={{ background: '#fff', color: '#6a85e0', textTransform: 'none', borderRadius: '22px', fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '0.9rem', py: 1, boxShadow: '0 4px 14px rgba(0,0,0,0.12)', '&:hover': { background: 'rgba(255,255,255,0.92)' } }} >
                Sign up
              </Button>
            </Link>

          </Box>
        
        </Box>
      
      </Collapse>

      <Box sx={{ textAlign: 'center', py: { xs: 4, sm: 5, md: 6 }, px: 2 }}>
        
        <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, fontFamily: "'Poppins', sans-serif", fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }, mb: 1 }}>
          Blogs
        </Typography>
        
        <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: { xs: '0.85rem', sm: '1rem' }, fontFamily: "'Poppins', sans-serif" }}>
          All news about Blogi in one place
        </Typography>

      </Box>
    
    </AppBar>
  
  );

}
