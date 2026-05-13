import { Box, Typography, Avatar, Paper, TextField, Button } from '@mui/material';

import Navbar from '../components/Navbar';
import Popular from '../components/Popular';
import Featured from '../components/Featured';
import Footer from '../components/Footer';

const brands = ['Google', 'Lyft', 'airbnb', 'Uber', 'Santander', 'SONY'];

export default function Home() {

  return (

    <Box sx={{ background: '#f5f7ff', minHeight: '100vh', fontFamily: "'Poppins', sans-serif", overflowX: 'hidden' }}>
      
      <Navbar />

      <Popular />

      <Box sx={{ py: { xs: 4, sm: 6, md: 8 }, px: { xs: 2, sm: 4, md: 6, lg: 8 }, background: '#fff', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'center', gap: { xs: 0, md: 8, lg: 15 } }}>

        <Box sx={{ flex: '1 1 200px', maxWidth: { xs: '100%', md: 400 }, textAlign: { xs: 'center', md: 'left' } }}>
          
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a2e', mb: 2, fontFamily: "'Poppins', sans-serif", fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.75rem' } }}>
            Why I started Blogi
          </Typography>

          <Typography sx={{ color: '#888', fontSize: { xs: '0.85rem', md: '0.9rem' }, lineHeight: 1.8, mb: 3, fontFamily: "'Poppins', sans-serif" }}>
            My name is Dan Gite, and I am the founder of Blogi. Blogi is my passion,
            which is why I'm so excited to launch this new product.
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: { xs: 'center', md: 'flex-start' } }}>
            
            <Avatar src="https://randomuser.me/api/portraits/men/32.jpg" sx={{ width: 44, height: 44, flexShrink: 0 }} />

            <Box sx={{ textAlign: 'left' }}>
              
              <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', fontFamily: "'Poppins', sans-serif", color: '#1a1a2e' }}>
                Robert Fox
              </Typography>

              <Typography sx={{ fontSize: '0.75rem', color: '#bbb', fontFamily: "'Poppins', sans-serif" }}>
                Feb 14, 2018
              </Typography>

            </Box>
          
          </Box>
        
        </Box>

        <Box sx={{ flex: '1 1 280px', maxWidth: { xs: '100%', sm: 520 }, position: 'relative', px: { xs: 0, sm: 2 } }}>
          
          <Box sx={{ position: 'absolute', top: { xs: 10, md: 20 }, right: { xs: 0, sm: -10, md: -20 }, width: { xs: 140, sm: 180 }, height: { xs: 130, sm: 160 }, background: '#f5a623', borderRadius: 3, zIndex: 0 }} />
          
          <Paper elevation={8} sx={{ position: 'relative', zIndex: 1, borderRadius: 3, overflow: 'hidden', p: { xs: 2, md: 2.5 }, background: '#fff' }}>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, alignItems: 'center' }}>
              
              <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#1a1a2e', fontFamily: "'Poppins', sans-serif" }}>
                Analytics
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 0.5, cursor: 'pointer' }}>
                
                {['#6a85e0', '#f5a623', '#e0e0e0'].map((c) => (
                  
                  <Box key={c} sx={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                
                ))}
              
              </Box>
            
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1, height: 100, mb: 1.5 }}>
              
              {[40, 60, 45, 80, 55, 70, 90, 65, 50, 75].map((h, i) => (
                
                <Box key={i} sx={{ flex: 1, height: `${h}%`, background: i === 7 ? '#6a85e0' : i === 4 ? '#f5a623' : '#e8ecf8', borderRadius: '3px 3px 0 0', transition: 'height 0.3s ease' }} />
              
              ))}
            
            </Box>

            <svg width="100%" height="40" viewBox="0 0 200 40">
              
              <polyline points="0,35 30,25 60,28 90,10 120,18 150,8 200,15" fill="none" stroke="#6a85e0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              <polyline points="0,38 30,32 60,36 90,25 120,30 150,22 200,28" fill="none" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4,3" />
            
            </svg>
          
          </Paper>
        
        </Box>
      
      </Box>

      <Featured />

      <Box sx={{ py: { xs: 5, sm: 6, md: 8 }, px: { xs: 2, sm: 4, md: 8 }, textAlign: 'center', background: '#fff' }}>
        
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1a1a2e', mb: 2, fontFamily: "'Poppins', sans-serif", fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.125rem' }, }}>
          You Are In Right Place
        </Typography>

        <Typography sx={{ color: '#aaa', mb: { xs: 4, md: 6 }, fontSize: { xs: '0.82rem', sm: '0.9rem' }, fontFamily: "'Poppins', sans-serif" }}>
          Some of the best teams are already transforming their management! And there is many apps
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 3, sm: 4, md: 5 }, rowGap: { xs: 2.5, md: 3 } }}>
          
          {brands.map((brand) => (

            <Typography key={brand} sx={{ fontSize: { xs: '1rem', sm: '1.4rem', md: '1.8rem' }, fontWeight: 1000, fontFamily: "'Poppins', sans-serif", color: '#ccc', letterSpacing: 2, transition: 'color 0.3s', cursor: 'default', '&:hover': { color: '#6a85e0' } }} >
              {brand}
            </Typography>
          
          ))}
        
        </Box>
      
      </Box>

      <Box sx={{ background: 'linear-gradient(135deg, #6a85e0 0%, #7b9ff5 100%)', borderRadius: 5, mx: { xs: 2, sm: 4, md: 6 }, py: { xs: 5, md: 6 }, px: { xs: 2, sm: 4, md: 8 }, textAlign: 'center' }}>
              
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 600, mb: 3, fontFamily: "'Poppins', sans-serif", fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
          Get notified about our blogs published
        </Typography>
      
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'center', alignItems: 'center', gap: { xs: 1.5, sm: 1.5 }, maxWidth: 480, mx: 'auto' }}>
                
          <TextField placeholder="Your email address" variant="outlined" size="small" fullWidth sx={{ background: '#fff', borderRadius: '8px', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontFamily: "'Poppins', sans-serif", fontSize: '0.85rem' } }} />
                
          <Button variant="contained" sx={{ background: '#f5a623', color: '#fff', textTransform: 'none', fontFamily: "'Poppins', sans-serif", fontWeight: 600, px: 3, py: 1, borderRadius: '8px', whiteSpace: 'nowrap', width: { xs: '100%', sm: 'auto' }, '&:hover': { background: '#5570cc' } }}>
            Join Us
          </Button>
      
        </Box>
            
      </Box>

      <Footer />
    
    </Box>
  
  );

}
