import { Box } from '@mui/material';
import SearchBar from './components/SearchBar';
import AccommodationList from './components/AccommodationList';
import FilterPanel from './components/FilterPanel';

export default function Marketplace() {
  return (
    <div style={{ width: "100%", backgroundColor: 'white', minHeight: "100vh" }}>
      <SearchBar />
      
      {/* Three-column container */}
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr', // Single column on mobile
          md: '300px 1fr 300px' // Three columns on desktop
        },
        gap: 3,
        px: { xs: 2, md: 4 },
        mt: 4,
        alignItems: 'flex-start'
      }}>
        
        {/* Left Filter Panel */}
        <Box sx={{ 
          position: { md: 'sticky' }, // Make sticky only on desktop
          top: 20,
          justifySelf: 'end' // Align to the right of its grid cell
        }}>
          <FilterPanel />
        </Box>

        {/* Center Accommodation List */}
        <Box sx={{ minWidth: 0 }}>
          <AccommodationList />
        </Box>
        
        {/* Right Spacer (empty) */}
        <Box sx={{ display: { xs: 'none', md: 'block' } }} />
        
      </Box>
    </div>
  );
} 