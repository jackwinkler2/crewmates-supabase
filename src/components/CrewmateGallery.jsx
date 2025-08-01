import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./CrewmateGallery.css";
import crewmateImg from "../assets/crewmate.png"

const CrewmateGallery = () => {
  const [crewmates, setCrewmates] = useState([]);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    const fetchCrewmates = async () => {
        const { data, error } = await supabase.from('crewmates').select('*');

        if (error) {
        console.error('Error fetching crewmates:', error.message);
        } else {
        console.log('Fetched crewmates:', data);
        setCrewmates(data);
        }

        setLoading(false);
    };

    fetchCrewmates();
    }, []);


  if (loading) {
    return <p>Loading crewmates...</p>;
  }

  return (
    <div className="gallery-container">
      <h1>Your Crewmate Gallery!</h1>
      {crewmates.length === 0 ? (
        <p>You haven't made a crewmate yet!</p>
      ) : (
        <div className="gallery-grid">
          {crewmates.map((crewmate) => (
            <div className="crewmate-card" key={crewmate.id} style={{ boxShadow: `0 4px 10px ${crewmate.color}` }}>
              <img src={crewmateImg} className="crewmateImg"></img>
              <h3>{crewmate.name}</h3>
              <p><strong>Speed:</strong> {crewmate.speed}</p>
              <p><strong>Color:</strong> {crewmate.color}</p>
              <Link to={`/edit/${crewmate.id}`}>
                <button className="edit-btn">Edit</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CrewmateGallery;
