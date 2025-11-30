import React from 'react';

console.log('🧪 TESTING PART C SOLUTIONS:\n');

// Test Exercise 1
const titleElement = React.createElement('h1', null, 'Welcome to Engineering College');
console.log('✅ Exercise 1:', titleElement);

// Test Exercise 2
const firstName = "Nurlan";
const lastName = "Shaidullaev";
const nameElement = React.createElement('p', null, `Hello, ${firstName} ${lastName}!`);
console.log('✅ Exercise 2:', nameElement);

// Test Exercise 6
const cardElement = React.createElement(
  'div',
  { className: 'card' },
  React.createElement('h2', null, 'Profile'),
  React.createElement('p', null, 'Welcome to your profile page.')
);
console.log('✅ Exercise 6:', cardElement);

// Test Exercise 12
const students = ["Ali", "Aida", "Nurlan"];
function StudentList() {
  return React.createElement(
    'ul',
    null,
    students.map((name, index) => 
      React.createElement('li', { key: index }, name)
    )
  );
}
console.log('✅ Exercise 12:', StudentList());

console.log('\n All Part C solutions completed!');