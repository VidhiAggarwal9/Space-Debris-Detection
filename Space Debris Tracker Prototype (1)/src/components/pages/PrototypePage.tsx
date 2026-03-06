import React, { useEffect, useState } from "react";

function PrototypePage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/data"); // Flask API endpoint
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Error fetching Flask data:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000); // refresh every 3 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">🚀 Space Debris Tracker</h1>
      {data ? (
        <div className="mt-4">
          <p><b>Object:</b> {data.object}</p>
          <p><b>Speed:</b> {data.speed}</p>
          <p><b>Altitude:</b> {data.altitude}</p>
          <img
            src={`http://127.0.0.1:5000/${data.image}`}
            alt="Detected Debris"
            className="mt-4 border rounded-lg"
            width="300"
          />
        </div>
      ) : (
        <p>Loading detection data...</p>
      )}
    </div>
  );
}

export default PrototypePage;
