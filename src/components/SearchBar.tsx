import { useState, useRef } from 'react';
import { Box, Divider } from '@mui/material';
import WhereSection from './WhereSection';
import DateSection from './DateSection';
import GuestsSection from './GuestsSection';
import SearchButton from './SearchButton';

export default function SearchBar() {
  const [where, setWhere] = useState('');
  const [showPlaces, setShowPlaces] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const [showGuests, setShowGuests] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <Box
      sx={{
        maxWidth: 900,
        minWidth: 900,
        mx: 'auto',
        mt: 6,
        borderRadius: 15,
        boxShadow: 3,
        bgcolor: activeSection === null ? '#fff' : '#efeef1',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <WhereSection
        where={where}
        setWhere={setWhere}
        showPlaces={showPlaces}
        setShowPlaces={setShowPlaces}
        anchorRef={anchorRef}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      
      <Divider
        orientation="vertical"
        flexItem
        sx={{
          height: 32,
          alignSelf: 'center',
          mx: 0.5,
          my: 0,
          zIndex: 1,
        }}
      />

      <DateSection
        checkIn={checkIn}
        setCheckIn={setCheckIn}
        checkOut={checkOut}
        setCheckOut={setCheckOut}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <Divider
        orientation="vertical"
        flexItem
        sx={{
          height: 32,
          alignSelf: 'center',
          mx: 0.5,
          my: 0,
          zIndex: 1,
        }}
      />

      <GuestsSection
        guests={guests}
        setGuests={setGuests}
        showGuests={showGuests}
        setShowGuests={setShowGuests}
        anchorRef={anchorRef}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <SearchButton activeSection={activeSection} />
    </Box>
  );
} 