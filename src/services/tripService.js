const API_URL = 'https://your-worker.your-subdomain.workers.dev';

export const getTrips = async () => {
  const res = await fetch(API_URL);
  return res.json();
}

export const addTrip = async (trip) => {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(trip)
  });
}
