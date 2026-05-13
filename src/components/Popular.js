import { Box, Typography, Card, CardMedia, CardContent, Avatar } from '@mui/material';

const blogs = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80',
    title: "Don't miss a single match this season. Whether it's an away.",
    author: 'Michal',
    time: '21 min',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1416339134316-0e91dc9ded92?w=400&q=80',
    title: 'Game or international tournament, Whether it\'s an away.',
    author: 'Michal',
    time: '2 h ago',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&q=80',
    title: 'Download to start streaming all major leagues, buffer-free.',
    author: 'Michal',
    time: '23 min ago',
  },
];


export default function Popular() {

  return (

    <Box sx={{ py: { xs: 5, sm: 6, md: 8 }, px: { xs: 2, sm: 4, md: 6, lg: 8 }, background: '#fff' }}>
      
      <Typography variant="h4" sx={{ textAlign: 'center', fontWeight: 700, mb: { xs: 3, md: 5 }, fontFamily: "'Poppins', sans-serif", color: '#1a1a2e', fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.125rem' } }}>
        Popular Blogs
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr', }, gap: { xs: 3, md: 4 } }}>

        {blogs.map((blog) => (
          
          <Card key={blog.id} elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid #f0f0f5', transition: 'box-shadow 0.3s ease, transform 0.3s ease', '&:hover': { boxShadow: '0 8px 30px rgba(107,133,224,0.15)', transform: 'translateY(-4px)', }, cursor: 'pointer' }}>
            
            <CardMedia component="img" image={blog.image} alt={blog.title} sx={{ height: "60%", objectFit: 'cover' }} />

            <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
            
              <Typography sx={{ fontWeight: 600, fontSize: { xs: '0.85rem', md: '0.9rem' }, color: '#1a1a2e', mb: 1.5, lineHeight: 1.5, fontFamily: "'Poppins', sans-serif" }}>
                {blog.title}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                
                <Avatar sx={{ width: 24, height: 24, bgcolor: '#6a85e0', fontSize: '0.7rem', flexShrink: 0 }}>
                  {blog.author[0]}
                </Avatar>
                
                <Typography sx={{ fontSize: '0.75rem', color: '#999', fontFamily: "'Poppins', sans-serif" }}>
                  By {blog.author}
                </Typography>
                
                <Typography sx={{ fontSize: '0.75rem', color: '#bbb', ml: 'auto', fontFamily: "'Poppins', sans-serif", flexShrink: 0 }}>
                  {blog.time}
                </Typography>

              </Box>
            
            </CardContent>
          
          </Card>
        
        ))}
      
      </Box>
    
    </Box>
  
  );
}
