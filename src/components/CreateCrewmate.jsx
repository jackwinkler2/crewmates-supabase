import { useState } from 'react';
import './CreateCrewmate.css';
import CrewImg from '../assets/homeimg.png';
import { supabase } from '../supabaseClient'

const colorOptions = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Black'];

const CreateCrewmate = () => {
  const [name, setName] = useState('');
  const [speed, setSpeed] = useState('');
  const [color, setColor] = useState('');

const handleCreate = async () => {
  if (!name || !speed || !color) {
    alert('Please fill out all fields.');
    return;
  }

  const { data, error } = await supabase
    .from('crewmates') // Replace with your actual table name if different
    .insert([
      { name, speed, color }
    ]);

  if (error) {
    console.error('Error creating crewmate:', error.message);
    alert('Something went wrong!');
  } else {
    console.log('Crewmate created:', data);
    alert('Crewmate created!');
    // Clear form
    setName('');
    setSpeed('');
    setColor('');
  }
};

  return (
    <div className="create-container">
      <h1>Create a New Crewmate</h1>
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

        <button type="submit" onClick={handleCreate}>Create Crewmate</button>
      </form>
    </div>
  );
};

export default CreateCrewmate;
