import { useEffect, useRef, useState } from 'react';
import { CssBaseline, Container, Button } from '@mui/material';
import PersonPinCircleIcon from '@mui/icons-material/PersonPinCircle';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';

const pinIcon = L.divIcon({
  className: '',
  html: '<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;background:#d81b60;border:2px solid #fff;transform:rotate(-45deg);box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 22],
});

// Leaflet + OpenStreetMap: no API key needed (Google Maps key was missing).
export default function Map() {
  const [center, setCenter] = useState({ lat: 41.410167, lng: 2.209742 });
  const [locationStatus, setLocationStatus] = useState('');
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;
    const map = L.map(containerRef.current).setView([center.lat, center.lng], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    markerRef.current = L.marker([center.lat, center.lng], { icon: pinIcon })
      .addTo(map)
      .bindPopup(`Latitude: ${center.lat}<br>Longitude: ${center.lng}`)
      .openPopup();
    mapRef.current = map;
    // The flex layout may settle after mount; make Leaflet re-measure so
    // tiles fill the container instead of leaving grey bands.
    requestAnimationFrame(() => map.invalidateSize());
    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mapRef.current && markerRef.current) {
      mapRef.current.setView([center.lat, center.lng], 15);
      markerRef.current
        .setLatLng([center.lat, center.lng])
        .setPopupContent(`Latitude: ${center.lat}<br>Longitude: ${center.lng}`)
        .openPopup();
    }
  }, [center]);

  function getCurrentPosition() {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not available in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationStatus('');
        setCenter({ lat: position.coords.latitude, lng: position.coords.longitude });
      },
      () => setLocationStatus('Could not get your location. Check location permissions.'),
    );
  }

  return (
    <>
      <CssBaseline />
      <Container maxWidth="md" className="MapContainer">
        <div className="MapCard">
          <div ref={containerRef} className="MapCanvas" aria-label="Map" />
          <Button
            variant="contained"
            color="primary"
            startIcon={<PersonPinCircleIcon />}
            id="LocationButton"
            onClick={getCurrentPosition}
          >
            Get My Location
          </Button>
          {locationStatus && (
            <p className="MapStatus" role="status">
              {locationStatus}
            </p>
          )}
        </div>
      </Container>
    </>
  );
}
