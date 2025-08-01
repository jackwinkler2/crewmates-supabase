import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './CreateCrewmate.css'; // Reuse same styles
import CrewImg from '../assets/homeimg.png';
import { supabase } from '../supabaseClient';

const colorOptions = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Black'];

const UpdateCrewmate = () => {
  const { id } = useParams(); // grab the crewmate ID from the URL
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [speed, setSpeed] = useState('');
  const [color, setColor] = useState('');

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching crewmate:', error.message);
        alert('Could not load crewmate.');
      } else {
        setName(data.name);
        setSpeed(data.speed);
        setColor(data.color);
      }
    };

    fetchCrewmate();
  }, [id]);

  const handleUpdate = async () => {
    if (!name || !speed || !color) {
      alert('Please fill out all fields.');
      return;
    }

    const { error } = await supabase
      .from('crewmates')
      .update({ name, speed, color })
      .eq('id', id);

    if (error) {
      console.error('Error updating crewmate:', error.message);
      alert('Update failed.');
    } else {
      alert('Crewmate updated!');
      navigate('/'); // Redirect after update
    }
  };

  const handleDelete = async () => {
    const confirm = window.confirm('Are you sure you want to delete this crewmate?');
    if (!confirm) return;

    const { error } = await supabase
      .from('crewmates')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting crewmate:', error.message);
      alert('Delete failed.');
    } else {
      alert('Crewmate deleted.');
      navigate('/');
    }
  };

  return (
    <div className="create-container">
      <h1>Update Crewmate</h1>
      <img src={CrewImg} alt="Crewmate" className="crew-img" />

      <form className="crewmate-form" onSubmit={(e) => e.preventDefault()}>
        <div className="input-row">
          <label>
            Name:
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label>
            Speed:
            <input
              type="text"
              placeholder="Enter speed"
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
            />
          </label>

          <div className="color-selector">
            <span>Color:</span>
            <div className="color-options-list">
              {colorOptions.map((c) => (
                <div
                  key={c}
                  className={`color-text-option ${color === c ? 'selected-text' : ''}`}
                  onClick={() => setColor(c)}
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="button-row">
          <button type="button" onClick={handleUpdate}>Update</button>
          <button type="button" onClick={handleDelete} className="delete-button">Delete</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateCrewmate;
