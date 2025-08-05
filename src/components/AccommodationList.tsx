import { Box } from '@mui/material';
import AccommodationCard from '../accommodationcard';
import { accommodationData } from '../data/accommodationData';

export default function AccommodationList() {
  return (
    <Box sx={{ 
      mt: 10, 
      mx: "auto", 
      width: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: "center", 
      justifyContent: "flex-start", 
      gap: 4 
    }}>
      {accommodationData.map((acc, idx) => (
        <AccommodationCard key={idx} data={acc} />
      ))}
    </Box>
  );
} 