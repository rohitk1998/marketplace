import LocationCityIcon from '@mui/icons-material/LocationCity';
import NearMeIcon from '@mui/icons-material/NearMe';
import ParkIcon from '@mui/icons-material/Park';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import TerrainIcon from '@mui/icons-material/Terrain';
import ApartmentIcon from '@mui/icons-material/Apartment';
import PublicIcon from '@mui/icons-material/Public';

export const recentSearches = [
  {
    icon: <LocationCityIcon sx={{ color: '#3b82f6', fontSize: 24 }} />,
    title: 'Jaipur',
    subtitle: '17 Jun – 14 Jul · 3 guests',
    iconBg: '#e6f0fa',
  },
  {
    icon: <BeachAccessIcon sx={{ color: '#06b6d4', fontSize: 24 }} />,
    title: 'Goa',
    subtitle: '5 May – 10 May · 2 guests',
    iconBg: '#e0f7fa',
  },
];

export const suggestedDestinations = [
  {
    icon: <NearMeIcon sx={{ color: '#6366f1', fontSize: 24 }} />,
    title: 'Nearby',
    subtitle: "Find what's around you",
    iconBg: "#e6e7fa"
  },
  {
    icon: <ParkIcon sx={{ color: '#22c55e', fontSize: 24 }} />,
    title: 'Chandigarh',
    subtitle: "Near you",
    iconBg: "#e6f7ec"
  },
  {
    icon: <LocationOnIcon sx={{ color: '#f59e42', fontSize: 24 }} />,
    title: 'New Delhi, Delhi',
    subtitle: "Family-friendly",
    iconBg: "#fff7e6"
  },
  {
    icon: <TerrainIcon sx={{ color: '#a3e635', fontSize: 24 }} />,
    title: 'Shimla, Himachal Pradesh',
    subtitle: "For nature lovers",
    iconBg: "#f0fbe6"
  },
  {
    icon: <ApartmentIcon sx={{ color: '#f43f5e', fontSize: 24 }} />,
    title: 'Mumbai, Maharashtra',
    subtitle: "City of dreams",
    iconBg: "#fde6ee"
  },
  {
    icon: <PublicIcon sx={{ color: '#0ea5e9', fontSize: 24 }} />,
    title: 'Dehradun, Uttarakhand',
    subtitle: "For nature lovers",
    iconBg: "#e6f6fa"
  },
];

export const places = [
  { name: 'Bangkok', country: 'Thailand' },
  { name: 'Singapore', country: 'Singapore' },
  { name: 'Tokyo', country: 'Japan' },
  { name: 'London', country: 'UK' },
  { name: 'Paris', country: 'France' },
  { name: 'New York', country: 'USA' },
  { name: 'Sydney', country: 'Australia' },
  { name: 'Dubai', country: 'UAE' },
]; 