import { Box, Typography, Popper, Paper, List, ListItem, ClickAwayListener } from '@mui/material';
import { RefObject } from 'react';
import { recentSearches, suggestedDestinations } from '../data/searchData';

interface WhereSectionProps {
  where: string;
  setWhere: (value: string) => void;
  showPlaces: boolean;
  setShowPlaces: (value: boolean) => void;
  anchorRef: RefObject<HTMLDivElement | null>;
  activeSection: string | null;
  setActiveSection: (value: string | null) => void;
}

export default function WhereSection({
  where,
  setWhere,
  showPlaces,
  setShowPlaces,
  anchorRef,
  activeSection,
  setActiveSection
}: WhereSectionProps) {
  return (
    <Box
      sx={{
        flex: 1,
        px: 3,
        py: 2,
        minWidth: 180,
        position: 'relative',
        borderRadius: '999px',
        transition: 'background 0.2s',
        background: 'white',
        cursor: 'pointer',
        mr: 0.5,
        '&:hover': {
          background: activeSection === 'where' ? 'white' : '#efeef1',
        },
      }}
      ref={anchorRef}
      tabIndex={0}
      onClick={() => {
        setShowPlaces(true);
        setActiveSection('where');
      }}
      onBlur={() => setActiveSection(null)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setShowPlaces(true); }}
    >
      <Typography variant="subtitle2" fontWeight={700}>Where</Typography>
      <Typography
        variant="body2"
        color={where ? 'text.primary' : 'text.secondary'}
      >
        {where || 'Search destinations'}
      </Typography>
      
      <Popper open={showPlaces} anchorEl={anchorRef.current} placement="bottom-start" style={{ zIndex: 1200 }}>
        <ClickAwayListener onClickAway={() => setShowPlaces(false)}>
          <Paper sx={{
            width: 350,
            maxHeight: 400,
            overflowY: 'auto',
            mt: 2,
            borderRadius: '28px',
            boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
            p: 0,
          }}>
            {/* Recent searches */}
            <Box sx={{ px: 3, pt: 3, pb: 1 }}>
              <Typography variant="subtitle2" sx={{ color: '#888', mb: 1 }}>
                Recent searches
              </Typography>
              {recentSearches.map((item, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#f5f5f5',
                    borderRadius: '16px',
                    px: 2,
                    py: 1.5,
                    mb: 2,
                  }}
                >
                  <Box sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
                    background: item.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                  }}>
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 600, fontSize: 16 }}>{item.title}</Typography>
                    <Typography sx={{ color: '#888', fontSize: 13 }}>{item.subtitle}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Suggested destinations */}
            <Box sx={{ px: 3, pt: 1, pb: 2 }}>
              <Typography variant="subtitle2" sx={{ color: '#888', mb: 1 }}>
                Suggested destinations
              </Typography>
              <List>
                {suggestedDestinations.map((item, idx) => (
                  <ListItem
                    key={idx}
                    sx={{
                      borderRadius: '16px',
                      px: 0,
                      py: 1,
                      mb: 0.5,
                      '&:hover': { background: '#f7f7f7' },
                      alignItems: 'flex-start',
                      display: 'flex',
                      cursor: 'pointer',
                    }}
                    onClick={() => { setWhere(item.title); setShowPlaces(false); }}
                  >
                    <Box sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      background: item.iconBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      mt: 0.5,
                    }}>
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 600, fontSize: 16 }}>{item.title}</Typography>
                      <Typography sx={{ color: '#888', fontSize: 13 }}>{item.subtitle}</Typography>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Box>
          </Paper>
        </ClickAwayListener>
      </Popper>
    </Box>
  );
} 