import React from 'react';

const items = ["JSX", "Components", "Hooks"];

// Original:
// function TopicList() {
//   return (
//     <ul>
//       {items.map((topic, index) => (
//         <li key={index}>{topic}</li>
//       ))}
//     </ul>
//   );
// }


function TopicList() {
  return React.createElement(
    'ul',
    null,
    items.map((topic, index) => 
      React.createElement('li', { key: index }, topic)
    )
  );
}

export default TopicList;