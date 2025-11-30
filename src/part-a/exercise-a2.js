import React from 'react';

// Original JSX:
// const element = (
//   <div className="card">
//     <h2>Profile</h2>
//     <p>Welcome to your profile page.</p>
//   </div>
// );


const element = React.createElement(
  'div',
  { className: 'card' },
  React.createElement('h2', null, 'Profile'),
  React.createElement('p', null, 'Welcome to your profile page.')
);

export default element;