import React from 'react';

// Original:
// function Info() {
//   return (
//     <>
//       <h2>Title</h2>
//       <p>Description text here.</p>
//     </>
//   );
// }

function Info() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('h2', null, 'Title'),
    React.createElement('p', null, 'Description text here.')
  );
}

export default Info;