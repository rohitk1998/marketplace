import { Box, Typography, IconButton, Popper, Paper, ClickAwayListener } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import { RefObject } from 'react';

interface GuestsSectionProps {
  guests: number;
  setGuests: (value: number) => void;
  showGuests: boolean;
  setShowGuests: (value: boolean) => void;
  anchorRef: RefObject<HTMLDivElement | null>;
  activeSection: string | null;
  setActiveSection: (value: string | null) => void;
}

export default function GuestsSection({
  guests,
  setGuests,
  showGuests,
  setShowGuests,
  anchorRef,
  activeSection,
  setActiveSection
}: GuestsSectionProps) {
  return (
    <Box 
      sx={{ 
        flex: 1, 
        px: 3, 
        py: 2, 
        minWidth: 120, 
        position: 'relative',
        borderRadius: '999px',
        transition: 'background 0.2s',
        background: activeSection === 'guests' ? '#efeef1' : 'transparent',
        cursor: 'pointer',
        '&:hover': {
          background: activeSection === 'guests' ? '#efeef1' : '#f5f5f5',
        },
      }}
      onClick={() => {
        setShowGuests(!showGuests);
        setActiveSection('guests');
      }}
      onBlur={() => setActiveSection(null)}
    >
      <Typography variant="subtitle2" fontWeight={700}>Who</Typography>
      <Typography
        variant="body2"
        color={guests > 1 ? 'text.primary' : 'text.secondary'}
        sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      >
        <PeopleIcon sx={{ fontSize: 18, mr: 1 }} />
        {guests > 1 ? `${guests} guests` : 'Add guests'}
      </Typography>
      
      <Popper open={showGuests} anchorEl={anchorRef.current} placement="bottom-end" style={{ zIndex: 1200 }}>
        <ClickAwayListener onClickAway={() => setShowGuests(false)}>
          <Paper sx={{ p: 2, minWidth: 180 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography>Guests</Typography>
              <Box>
                <IconButton onClick={() => setGuests(Math.max(1, guests - 1))}>-</IconButton>
                <Typography component="span" sx={{ mx: 1 }}>{guests}</Typography>
                <IconButton onClick={() => setGuests(guests + 1)}>+</IconButton>
              </Box>
            </Box>
          </Paper>
        </ClickAwayListener>
      </Popper>
    </Box>
  );
} 