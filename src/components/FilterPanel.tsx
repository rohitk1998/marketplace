import {
  Box, Typography, Slider, Checkbox, FormControlLabel,
  Rating, Button, Divider, FormGroup
} from '@mui/material';

function valuetext(value: number) {
  return `₹${value.toLocaleString()}`;
}

const FilterPanel = () => {
  return (
    <Box
      sx={{
        width: 300,
        height: 'fit-content',
        p: 2
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
        Filters
      </Typography>

      {/* Price Range */}
      <Box mb={4}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>Your budget</Typography>
        <Slider
          defaultValue={[0, 50000]}
          min={0}
          max={100000}
          step={1000}
          valueLabelDisplay="auto"
          getAriaValueText={valuetext}
          valueLabelFormat={valuetext}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">₹0</Typography>
            <Typography variant="body2" color="text.secondary">₹100,000+</Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: 'grey.200' }} />

      {/* Deals */}
      <Box mb={4}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Deals & Discounts</Typography>
        <FormGroup>
          <FormControlLabel control={<Checkbox defaultChecked size="small" />} label="Free cancellation" />
          <FormControlLabel control={<Checkbox size="small" />} label="Book now, pay later" />
          <FormControlLabel control={<Checkbox size="small" />} label="Special Offers" />
        </FormGroup>
      </Box>

      <Divider sx={{ my: 3, borderColor: 'grey.200' }} />

      {/* Star Rating */}
      <Box mb={4}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>Star rating</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {[5, 4, 3, 2, 1].map(stars => (
                <Button 
                  key={stars} 
                  variant="outlined" 
                  sx={{ 
                    justifyContent: 'flex-start', 
                    color: 'text.primary', 
                    borderColor: 'grey.300',
                    '&:hover': {
                      backgroundColor: 'grey.100',
                      borderColor: 'grey.400'
                    }
                  }}
                >
                    <Rating name="read-only" value={stars} readOnly size="small" />
                </Button>
            ))}
        </Box>
      </Box>

       <Divider sx={{ my: 3, borderColor: 'grey.200' }} />

       {/* Guest Rating */}
       <Box mb={4}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Guest rating</Typography>
        <FormGroup>
            <FormControlLabel control={<Checkbox size="small" />} label="9+ Exceptional" />
            <FormControlLabel control={<Checkbox size="small" />} label="8+ Excellent" />
            <FormControlLabel control={<Checkbox size="small" />} label="7+ Very Good" />
        </FormGroup>
       </Box>

       <Divider sx={{ my: 3, borderColor: 'grey.200' }} />

       {/* Amenities */}
       <Box mb={4}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Popular filters</Typography>
        <FormGroup>
            <FormControlLabel control={<Checkbox size="small" />} label="Breakfast included" />
            <FormControlLabel control={<Checkbox size="small" />} label="Swimming pool" />
            <FormControlLabel control={<Checkbox size="small" />} label="Parking" />
            <FormControlLabel control={<Checkbox size="small" />} label="Pet friendly" />
        </FormGroup>
       </Box>

      <Button variant="contained" fullWidth size="large" sx={{ mt: 2, py: 1.5, fontWeight: 700, borderRadius: 2, boxShadow: 'none' }}>
        Show results
      </Button>
    </Box>
  );
};

export default FilterPanel; 