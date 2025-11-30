import React from 'react';

// Original:
// const element = (
//   <div style={{ padding: "10px", borderRadius: "8px" }}>
//     Inline styled box
//   </div>
// );

const element = React.createElement(
  'div',
  { 
    style: { 
      padding: "10px", 
      borderRadius: "8px" 
    } 
  },
  'Inline styled box'
);

export default element;