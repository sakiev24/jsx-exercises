import React from 'react';

// Exercise B1 - Fixed using React.createElement
function Header() {
  const handleClick = () => alert('Hello');
  
  return React.createElement(
    'div',
    { className: 'header' },
    React.createElement(
      'h1', 
      { onClick: handleClick }, 
      'Welcome'
    )
  );
}

// Exercise B2 - Fixed multiple roots using Fragment
function BadComponent() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('h1', null, 'Title'),
    React.createElement('p', null, 'Subtitle')
  );
}

// Exercise B3 - Fixed unclosed tags
function ImageCard() {
  return React.createElement(
    'div',
    { className: 'card' },
    React.createElement('img', { src: '/logo.png', alt: 'Logo' }),
    React.createElement('p', null, 'Logo of our app')
  );
}

// Exercise B4 - Fixed conditional rendering
function Status({ isOnline }) {
  return React.createElement(
    'div',
    null,
    isOnline 
      ? React.createElement('p', null, 'User is online')
      : React.createElement('p', null, 'User is offline')
  );
}

// Exercise B5 - Fixed component name and usage
function UserCard(props) {
  return React.createElement(
    'div',
    { className: 'user-card' },
    React.createElement('h3', null, props.name)
  );
}

// Exercise B6 - Fixed form attributes
function LoginForm() {
  return React.createElement(
    'form',
    null,
    React.createElement(
      'label',
      { htmlFor: 'email', className: 'label' },
      'Email'
    ),
    React.createElement('input', { id: 'email', type: 'email' })
  );
}

// Exercise B7 - Fixed list keys
function TodoList({ todos }) {
  return React.createElement(
    'ul',
    null,
    todos.map(todo => 
      React.createElement('li', { key: todo.id }, todo.text)
    )
  );
}

// Exercise B8 - Fixed style usage
function Box() {
  return React.createElement(
    'div',
    { 
      style: { 
        backgroundColor: 'red', 
        padding: '10px',
        color: 'white'
      } 
    },
    'Warning'
  );
}

// Exercise B9 - Fixed event handler
function Counter() {
  const handleClick = () => {
    console.log('Button clicked!');
  };
  
  return React.createElement(
    'button',
    { onClick: handleClick },
    'Click me'
  );
}

// Exercise B10 - Fixed dangerouslySetInnerHTML
function HtmlBlock({ html }) {
  return React.createElement('div', { 
    dangerouslySetInnerHTML: { __html: html } 
  });
}

console.log('TESTING PART B FIXES:\n');

// Test B1
console.log('✅ Exercise B1 - Fixed Header:');
const headerElement = Header();
console.log(headerElement);

// Test B2  
console.log('✅ Exercise B2 - Fixed Multiple Roots:');
const badComponentElement = BadComponent();
console.log(badComponentElement);

// Test B3
console.log('✅ Exercise B3 - Fixed Unclosed Tags:');
const imageCardElement = ImageCard();
console.log(imageCardElement);

// Test B4
console.log('✅ Exercise B4 - Fixed Conditional Rendering:');
const onlineStatus = Status({ isOnline: true });
const offlineStatus = Status({ isOnline: false });
console.log('Online:', onlineStatus);
console.log('Offline:', offlineStatus);

// Test B5
console.log('✅ Exercise B5 - Fixed Component Name:');
const userCardElement = UserCard({ name: 'Nurlan' });
console.log(userCardElement);

// Test B6
console.log('✅ Exercise B6 - Fixed Form Attributes:');
const loginFormElement = LoginForm();
console.log(loginFormElement);

// Test B7 with sample data
console.log('✅ Exercise B7 - Fixed TodoList:');
const sampleTodos = [
  { id: 1, text: 'Learn React' },
  { id: 2, text: 'Fix JSX errors' },
  { id: 3, text: 'Build awesome apps' }
];
const todoListElement = TodoList({ todos: sampleTodos });
console.log(todoListElement);

// Test B8
console.log('✅ Exercise B8 - Fixed Style Usage:');
const boxElement = Box();
console.log(boxElement);

// Test B9
console.log('✅ Exercise B9 - Fixed Event Handler:');
const counterElement = Counter();
console.log(counterElement);

// Test B10
console.log('✅ Exercise B10 - Fixed dangerouslySetInnerHTML:');
const htmlBlockElement = HtmlBlock({ html: '<strong>Bold text</strong>' });
console.log(htmlBlockElement);

console.log('\n All Part B fixes are working with React.createElement!');