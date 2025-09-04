import React from 'react';
import PropTypes from 'prop-types';

const UserCard = ({ name, age }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '12px', margin: '10px' }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};

// 🔍 PropTypes validation
UserCard.propTypes = {
  name: PropTypes.string.isRequired, // must be a string
  age: PropTypes.number               // optional number
};

// 🧪 Default props (optional fallback)
UserCard.defaultProps = {
  name: "Anonymous",
  age: null
};
