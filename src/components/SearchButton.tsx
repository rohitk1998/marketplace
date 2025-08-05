import { Box, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchButtonProps {
  activeSection: string | null;
}

export default function SearchButton({ activeSection }: SearchButtonProps) {
  return (
    <Box sx={{ pl: 2, pr: 2, display: 'flex', justifyContent: 'flex-end', minWidth: 156 }}>
      <IconButton
        sx={{
          bgcolor: '#845ec2',
          color: '#fff',
          minWidth: 48,
          width: activeSection ? 120 : 48,
          height: 48,
          boxShadow: 2,
          borderRadius: '999px',
          transition: 'width 0.5s ease, background 0.5s',
          overflow: 'hidden',
          justifyContent: 'flex-start',
          alignItems: 'center',
          px: 2,
          '&:hover': { bgcolor: '#b39cd0' },
        }}
      >
        <SearchIcon 
          style={{
            fontSize: 18,
            fontWeight: 800
          }}
        />
        <span
          style={{
            marginLeft: 8,
            opacity: activeSection ? 1 : 0,
            maxWidth: activeSection ? 60 : 0,
            transition: 'opacity 0.5s, max-width 0.5s cubic-bezier(.4,2,.6,1)',
            whiteSpace: 'nowrap',
            fontWeight: 600,
            fontSize: 14,
            color: '#fff',
            display: 'inline-block',
            overflow: 'hidden',
          }}
        >
          Search
        </span>
      </IconButton>
    </Box>
  );
} 