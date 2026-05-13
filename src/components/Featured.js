import { Box, Typography, Card, CardMedia, CardContent, Avatar } from '@mui/material';

const featured = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&q=80',
    title: 'Why I started Blogi',
    desc: 'My name is Dan Gite and I am the founder of Blogi. Blogi is my passion which is why I\'m so excited.',
    author: 'Rebecca Stewart',
    date: 'Feb 14, 2018',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
    title: 'Blogi Launches Public URL',
    desc: 'My name is Dan Gite and I am the founder of Blogi. Blogi is my passion, what makes it unique.',
    author: 'Cason Stewart',
    date: 'Feb 14, 2018',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=400&q=80',
    title: 'Why I started Blogi',
    desc: 'My name is Dan Gite and I am the founder of Blogi. Blogi is my passion, what makes it exciting.',
    author: 'To Alex Danton',
    date: 'Feb 14, 2018',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    title: 'Why I started Blogi',
    desc: 'My name is Dan Gite and I am the founder of Blogi. This is why I launched this new product.',
    author: 'To Alex Danton',
    date: 'Feb 14, 2018',
  },
];


export default function Featured() {
  
  return (
    
    <Box sx={{ py: { xs: 5, sm: 6, md: 8 }, px: { xs: 2, sm: 4, md: 6, lg: 8 }, background: '#fafbff' }}>
      
      <Typography variant="h4" sx={{ textAlign: 'center', fontWeight: 700, mb: { xs: 3, md: 5 }, fontFamily: "'Poppins', sans-serif", color: '#1a1a2e', fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.125rem' } }}>
        Featured Blogs
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, sm: 2.5, md: 3 } }}>
        
        {featured.map((blog) => (
          
          <Card key={blog.id} elevation={0} sx={{ display: 'column', flexDirection: { xs: 'column', sm: 'row' }, borderRadius: 3, overflow: 'hidden', border: '1px solid #f0f0f5', background: '#fff', transition: 'box-shadow 0.3s ease, transform 0.3s ease', '&:hover': { boxShadow: '0 8px 30px rgba(107,133,224,0.12)', transform: 'translateY(-3px)' }, cursor: 'pointer' }}>
            
            <CardMedia component="img" image={blog.image} alt={blog.title} sx={{ width: '100%', objectFit: 'cover', flexShrink: 0 }} />

            <CardContent sx={{ p: { xs: 2, md: 2.5 }, flex: 1 }}>
              
              <Typography sx={{ fontWeight: 700, fontSize: { xs: '0.88rem', md: '1rem' }, color: '#1a1a2e', mb: 0.8, fontFamily: "'Poppins', sans-serif" }}>
                {blog.title}
              </Typography>

              <Typography sx={{ fontSize: { xs: '0.76rem', md: '0.78rem' }, color: '#888', mb: 1.5, lineHeight: 1.6, fontFamily: "'Poppins', sans-serif", display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }} >
                {blog.desc}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                
                <Avatar sx={{ width: 22, height: 22, bgcolor: '#6a85e0', fontSize: '0.65rem', flexShrink: 0 }}>
                  {blog.author[0]}
                </Avatar>
                
                <Box>
                
                  <Typography sx={{ fontSize: '0.72rem', color: '#555', fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                    {blog.author}
                  </Typography>

                  <Typography sx={{ fontSize: '0.68rem', color: '#bbb', fontFamily: "'Poppins', sans-serif" }}>
                    {blog.date}
                  </Typography>
                
                </Box>
              
              </Box>
            
            </CardContent>
          
          </Card>
        
        ))}
      
      </Box>

    </Box>
  
  );

}
