import { Box, Typography, Chip, IconButton, Button, Tooltip } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { useState } from 'react';

const sample = {
  name: "The Prime Delhi",
  rating: 5,
  reviewScore: 8.1,
  reviewText: "Excellent",
  reviewCount: 3882,
  boosted: true,
  isFavorite: false,
  address: "Pahar Ganj, New Delhi and NCR",
  mapUrl: "https://maps.google.com/?q=28.6448,77.216721",
  offers: ["Breakfast", "Welcome drink", "Parking", "Free WiFi"],
  coupon: {
    code: "WEEKENDSALE",
    discount: 9239,
    applied: true,
    text: "Coupon Code WEEKENDSALE applied - Rs. 9,239 off!"
  },
  megaSale: true,
  oldPrice: 89000,
  newPrice: 20761,
  discountPercent: 77,
  freeCancellation: true,
  images: [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1464983953574-0892a716854b",
    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
    "https://images.unsplash.com/photo-1465101046530-73398c7f28ca"
  ]
};

const AccommodationCard = ({ data = sample }) => {
  const [imgIdx, setImgIdx] = useState(0);

  return (
    <Box sx={{
      display: 'flex',
      bgcolor: 'rgba(239, 237, 243, 0.04)',
      borderRadius: 3,
      boxShadow: 2,
      overflow: 'hidden',
      minWidth: 800,
      maxWidth: 900,
      fontFamily: 'Inter, sans-serif',
      position: 'relative'
    }}>
      {/* Left: Images */}
      <Box sx={{ width: 220, position: 'relative', flexShrink: 0 }}>
        <img
           loading='lazy'
          src={data.images[imgIdx]}
          alt={data.name}
          style={{ width: '100%', height: 160, objectFit: 'cover', borderTopLeftRadius: 12 }}
        />
        {/* Thumbnails */}
        <Box sx={{ display: 'flex', mt: 0.5, px: 1, gap: 0.5 }}>
          {data.images.slice(0, 3).map((img, i) => (
            <Box
              key={i}
              component="img"
              src={img}
              alt=""
              sx={{
                width: 48, height: 36, objectFit: 'cover', borderRadius: 1,
                border: imgIdx === i ? '2px solid #ff385c' : '2px solid transparent',
                cursor: 'pointer'
              }}
              onClick={() => setImgIdx(i)}
            />
          ))}
          {data.images.length > 3 && (
            <Box
              sx={{
                width: 48, height: 36, borderRadius: 1, bgcolor: '#0008',
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 600, fontSize: 14, cursor: 'pointer'
              }}
              onClick={() => setImgIdx(3)}
            >
              See all
            </Box>
          )}
        </Box>
        {/* Heart Icon */}
        <IconButton sx={{
          position: 'absolute', top: 8, right: 8, bgcolor: '#fff', boxShadow: 1, zIndex: 2
        }}>
          <FavoriteBorderIcon sx={{ color: '#ff385c' }} />
        </IconButton>
      </Box>

      {/* Right: Details */}
      <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* Top Row: Boosted, Title, Rating, Location, Map */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {data.boosted && (
            <Chip label="Boosted" size="small" sx={{ bgcolor: '#e6f0fa', color: '#1976d2', fontWeight: 600 }} />
          )}
          <Typography variant="h6" sx={{ fontWeight: 700, flex: 1, ml: 1 }}>{data.name}</Typography>
          <StarIcon sx={{ color: '#ff9800', fontSize: 20, mr: 0.5 }} />
          <Typography sx={{ fontWeight: 600 }}>{data.rating}</Typography>
          <LocationOnIcon sx={{ color: '#888', fontSize: 18, ml: 2, mr: 0.5 }} />
          <Typography sx={{ color: '#555', fontSize: 15 }}>{data.address}</Typography>
          <a href={data.mapUrl} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 8, color: '#1976d2', fontWeight: 600, fontSize: 14 }}>
            Map
          </a>
        </Box>

        {/* Offers */}
        <Box sx={{ mt: 1, mb: 1, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Typography sx={{ color: '#888', fontSize: 15, mr: 1 }}>This property offers:</Typography>
          {data.offers.map((offer, i) => (
            <Chip key={i} label={offer} size="small" sx={{ bgcolor: '#f7f7f7', fontWeight: 500 }} />
          ))}
        </Box>

        {/* Coupon/Discount */}
        {data.coupon && data.coupon.applied && (
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#009966', fontWeight: 600, mb: 1 }}>
            <LocalOfferIcon sx={{ fontSize: 18, mr: 0.5 }} />
            <Typography sx={{ fontSize: 14 }}>{data.coupon.text}</Typography>
          </Box>
        )}

        {/* Price and Sale */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box>
            {data.megaSale && (
              <Chip label="MEGA SALE" size="small" sx={{ bgcolor: '#ffe6e6', color: '#d32f2f', fontWeight: 700, mb: 0.5 }} />
            )}
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
              <Typography sx={{ color: '#888', fontSize: 16, textDecoration: 'line-through', mr: 1 }}>
                {`₹${data.oldPrice.toLocaleString()}`}
              </Typography>
              <Typography sx={{ color: '#d32f2f', fontWeight: 700, fontSize: 22 }}>
                ₹{data.newPrice.toLocaleString()}
              </Typography>
              <Typography sx={{ color: '#009966', fontWeight: 600, fontSize: 15 }}>
                -{data.discountPercent}%
              </Typography>
            </Box>
            <Typography sx={{ color: '#009966', fontWeight: 600, fontSize: 14 }}>
              + FREE CANCELLATION
            </Typography>
          </Box>
          {/* Review Score */}
          <Box sx={{
            ml: 'auto', bgcolor: '#e6f0fa', px: 2, py: 1, borderRadius: 2, textAlign: 'center', minWidth: 90
          }}>
            <Typography sx={{ color: '#1976d2', fontWeight: 700, fontSize: 18 }}>
              {data.reviewScore} <span style={{ fontSize: 15, fontWeight: 600 }}>{data.reviewText}</span>
            </Typography>
            <Typography sx={{ color: '#888', fontSize: 13 }}>
              {data.reviewCount.toLocaleString()} reviews
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AccommodationCard;