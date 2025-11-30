import React from 'react';

function Button({ label }) {
  return React.createElement(
    'button',
    { className: 'btn' },
    label
  );
}


function App() {
  return React.createElement(
    'div',
    { className: 'app' },
    React.createElement('h1', null, 'My App'),
    React.createElement(Button, { label: "Click me" })
  );
}

export { Button, App };