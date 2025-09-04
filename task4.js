import React from 'react';

const ItemList = ({ items }) => {
  return (
    <ul style={{ padding: '0 20px', lineHeight: '1.6' }}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

// 🔍 PropTypes validation
import PropTypes from 'prop-types';

ItemList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired
};

// 🧪 Usage
const sampleItems = ["Lactobacillus rhamnosus", "Bifidobacterium longum", "Akkermansia muciniphila"];

export default function App() {
  return (
    <div>
      <h3>Probiotic Strains</h3>
      <ItemList items={sampleItems} />
    </div>
  );
}
