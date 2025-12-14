import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css'
function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const statesAndUTs = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands',
    'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep', 'The Government of NCT of Delhi',
    'Puducherry', 'Ladakh', 'Jammu and Kashmir'
  ];
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };
  const filteredStates = statesAndUTs.filter(state =>
    state.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleStateClick = (state) => {
    const stateURL = state.replace(/\s+/g, '-').toLowerCase();
    navigate(`/states/${stateURL}`);
    setSearchTerm('');
  };
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for a State or Union Territory.."
        value={searchTerm}
        onChange={handleSearch}
      />
      {searchTerm && (
        <ul>
          {filteredStates.map((state, index) => (
            <li key={index} onClick={() => handleStateClick(state)}>
              {state}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default SearchBar;