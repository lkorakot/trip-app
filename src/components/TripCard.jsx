export default function TripCard({ trip }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '12px', margin: '8px' }}>
      <h2>{trip.name}</h2>
      <p>{trip.startDate} - {trip.endDate}</p>
    </div>
  );
}
