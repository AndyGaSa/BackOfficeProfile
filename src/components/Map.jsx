import { useEffect, useRef, useState } from 'react';
import {
  CssBaseline, Typography, Container, Button,
} from '@mui/material';
import PersonPinCircleIcon from '@mui/icons-material/PersonPinCircle';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';

const pinIcon = L.divIcon({ className: '', html: '<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;background:#d81b60;border:2px solid #fff;transform:rotate(-45deg);box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>', iconSize: [22, 22], iconAnchor: [11, 22] });


// Leaflet + OpenStreetMap: no API key needed (Google Maps key was missing).
export default function Map() {
  const [center, setCenter] = useState({ lat: 41.410167, lng: 2.209742 });
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;
    const map = L.map(containerRef.current).setView([center.lat, center.lng], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    markerRef.current = L.marker([center.lat, center.lng], { icon: pinIcon }).addTo(map)
      .bindPopup(`Latitude: ${center.lat}<br>Longitude: ${center.lng}`).openPopup();
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mapRef.current && markerRef.current) {
      mapRef.current.setView([center.lat, center.lng], 15);
      markerRef.current.setLatLng([center.lat, center.lng])
        .setPopupContent(`Latitude: ${center.lat}<br>Longitude: ${center.lng}`).openPopup();
    }
  }, [center]);

  function getCurrentPosition() {
    navigator.geolocation.getCurrentPosition((position) => {
      setCenter({ lat: position.coords.latitude, lng: position.coords.longitude });
    });
  }

  return (
    <>
      <CssBaseline />
      <Container maxWidth="md" className="MapContainer">
        <Typography component="div" style={{ backgroundColor: 'whitesmoke', height: '70vh' }}>
          <div ref={containerRef} style={{ width: '100%', height: '55vh' }} aria-label="Map" />
          <Button variant="contained" color="primary" startIcon={<PersonPinCircleIcon />} id="LocationButton" onClick={getCurrentPosition}>
            Get My Location
          </Button>
        </Typography>
      </Container>
    </>
  );
}
