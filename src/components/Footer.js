import { Box, Typography, Button, Divider, IconButton } from '@mui/material';

import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Press', 'Leadership', 'Download'],
  Support: ['Contact', 'Sitemap', 'Press Policy', 'Foundation'],
  Legal: ['Privacy Policy', 'Terms of Use', 'Cookie Policy'],
  Company: ['About', 'Blog', 'Team', 'Newsletter']
};


export default function Footer() {
  
  return (
    
    <Box>

      <Box sx={{ py: { xs: 1.5, md: 3 }, px: { xs: 2, sm: 4, md: 6, lg: 8 }, pt: {xs: 4, sm: 6, md: 8} }}>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: '1.5fr 1fr 1fr', md: '2fr 1fr 1fr 1fr 1fr' }, gap: { xs: 3, md: 4 }, mb: { xs: 4, md: 5 } }}>
          
          <Box sx={{ gridColumn: { xs: '1 / -1', sm: '1 / 2', md: '1 / 2' } }}>
            
            <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: "'Poppins', sans-serif", mb: 1.5, letterSpacing: 1 }}>
              BLOGI
            </Typography>

            <Typography sx={{ color: '#888', fontSize: '0.8rem', lineHeight: 1.8, fontFamily: "'Poppins', sans-serif", maxWidth: { xs: '100%', md: 180 }, mb: 2 }}>
              All news about Blogi in one place. Stay updated with the latest.
            </Typography>

            <Button variant="contained" sx={{ background: '#f5a623', color: '#fff', textTransform: 'none', fontFamily: "'Poppins', sans-serif", fontWeight: 600, borderRadius: '20px', px: 2.5, fontSize: '0.78rem', '&:hover': { background: '#5570cc' } }}>
              Download Now
            </Button>

          </Box>

          {Object.entries(footerLinks).map(([section, links]) => (
          
            <Box key={section}>
              
              <Typography sx={{ fontWeight: 700, mb: { xs: 1.5, md: 2 }, fontSize: '0.85rem', fontFamily: "'Poppins', sans-serif" }}>
                {section}
              </Typography>
              
              {links.map((link) => (
                
                <Typography key={link} sx={{ color: '#888', fontSize: '0.78rem', mb: 0.9, cursor: 'pointer', fontFamily: "'Poppins', sans-serif", transition: 'color 0.2s', '&:hover': { color: '#6a85e0' } }}>
                  {link}
                </Typography>
                
              ))}

            </Box>
          
          ))}
        
        </Box>

        <Divider sx={{ borderColor: '#2a2a3e', mb: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'center', sm: 'center' }, gap: 2, textAlign: { xs: 'center', sm: 'left' } }}>
          
          <Typography sx={{ color: '#666', fontSize: '0.75rem', fontFamily: "'Poppins', sans-serif" }}>
            © 2018 Blogi. All rights reserved.
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            
            {[TwitterIcon, FacebookIcon, InstagramIcon].map((Icon, i) => (
              
              <IconButton key={i} size="small" sx={{ color: '#666', transition: 'color 0.2s', '&:hover': { color: '#6a85e0', background: 'transparent' } }}>
                
                <Icon sx={{ fontSize: 18 }} />
              
              </IconButton>
            
            ))}
          
          </Box>
        
        </Box>
      
      </Box>
    
    </Box>
  
  );

}
