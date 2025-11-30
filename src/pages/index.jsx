import { useEffect, useState } from 'react';
import { getTrips } from '../services/tripService';
import TripCard from '../components/TripCard';

export default function Dashboard() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    async function fetchTrips() {
      const data = await getTrips();
      setTrips(data);
    }
    fetchTrips();
  }, []);

  return (
    <div>
      <h1>My Trips</h1>
      {trips.map(trip => (
        <TripCard key={trip.id} trip={trip} />
      ))}
    </div>
  );
}
