import { Box, Typography, Divider } from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DateSectionProps {
  checkIn: Date | null;
  setCheckIn: (date: Date | null) => void;
  checkOut: Date | null;
  setCheckOut: (date: Date | null) => void;
  activeSection: string | null;
  setActiveSection: (value: string | null) => void;
}

export default function DateSection({
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  activeSection,
  setActiveSection
}: DateSectionProps) {
  return (
    <>
      {/* Check in */}
      <Box 
        sx={{ 
          flex: 1, 
          px: 3, 
          py: 2, 
          minWidth: 150,
          borderRadius: '999px',
          transition: 'background 0.2s',
          background: activeSection === 'checkin' ? '#efeef1' : 'transparent',
          cursor: 'pointer',
          '&:hover': {
            background: activeSection === 'checkin' ? '#efeef1' : '#f5f5f5',
          },
        }}
        onClick={() => setActiveSection('checkin')}
        onBlur={() => setActiveSection(null)}
      >
        <Typography variant="subtitle2" fontWeight={700}>Check in</Typography>
        <DatePicker
          selected={checkIn}
          onChange={date => setCheckIn(date)}
          selectsStart
          startDate={checkIn}
          endDate={checkOut}
          placeholderText="Add dates"
          customInput={
            <Typography
              variant="body2"
              color={checkIn ? 'text.primary' : 'text.secondary'}
              sx={{ cursor: 'pointer' }}
            >
              {checkIn ? checkIn.toLocaleDateString() : 'Add dates'}
            </Typography>
          }
        />
      </Box>
      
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
      
      {/* Check out */}
      <Box 
        sx={{ 
          flex: 1, 
          px: 3, 
          py: 2, 
          minWidth: 150,
          borderRadius: '999px',
          transition: 'background 0.2s',
          background: activeSection === 'checkout' ? '#efeef1' : 'transparent',
          cursor: 'pointer',
          '&:hover': {
            background: activeSection === 'checkout' ? '#efeef1' : '#f5f5f5',
          },
        }}
        onClick={() => setActiveSection('checkout')}
        onBlur={() => setActiveSection(null)}
      >
        <Typography variant="subtitle2" fontWeight={700}>Check out</Typography>
        <DatePicker
          selected={checkOut}
          onChange={date => setCheckOut(date)}
          selectsEnd
          startDate={checkIn}
          endDate={checkOut}
          minDate={checkIn ?? undefined}
          placeholderText="Add dates"
          customInput={
            <Typography
              variant="body2"
              color={checkOut ? 'text.primary' : 'text.secondary'}
              sx={{ cursor: 'pointer' }}
            >
              {checkOut ? checkOut.toLocaleDateString() : 'Add dates'}
            </Typography>
          }
        />
      </Box>
    </>
  );
} 