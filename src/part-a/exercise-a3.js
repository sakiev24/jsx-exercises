import React from 'react';

const name = "Nurlan";
const age = 42;

// Original JSX:
// const element = (
//   <p>
//     {name} is {age} years old.
//   </p>
// );

const element = React.createElement(
  'p',
  null,
  `${name} is ${age} years old.`
);

export default element;