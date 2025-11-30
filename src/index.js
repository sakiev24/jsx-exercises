import React from 'react';

// Import all your solutions
import elementA1 from './part-a/exercise-a1.js';
import elementA2 from './part-a/exercise-a2.js';
import elementA3 from './part-a/exercise-a3.js';
import Greeting from './part-a/exercise-a4.js';
import TopicList from './part-a/exercise-a5.js';
import { App } from './part-a/exercise-a6.js';
import elementA7 from './part-a/exercise-a7.js';
import Info from './part-a/exercise-a8.js';

console.log('🧪 TESTING REACT ELEMENTS:\n');

// Test Exercise A1
console.log('✅ Exercise A1 - Simple Heading:');
console.log(elementA1);
console.log('Type:', elementA1.type);
console.log('Props:', elementA1.props);
console.log('Children:', elementA1.props.children);
console.log('---');

// Test Exercise A2
console.log('✅ Exercise A2 - Wrapper with Children:');
console.log(elementA2);
console.log('Type:', elementA2.type);
console.log('Props:', elementA2.props);
console.log('Children Count:', elementA2.props.children.length);
console.log('---');

// Test Exercise A3
console.log('✅ Exercise A3 - Variables in JSX:');
console.log(elementA3);
console.log('Text Content:', elementA3.props.children);
console.log('---');

// Test Exercise A4 - Create an instance
console.log('✅ Exercise A4 - Component Return:');
const greetingElement = Greeting({ name: "Nurlan" });
console.log(greetingElement);
console.log('---');

// Test Exercise A5
console.log('✅ Exercise A5 - List Rendering:');
const topicListElement = TopicList();
console.log(topicListElement);
console.log('Children Count:', topicListElement.props.children.length);
console.log('---');

// Test Exercise A7
console.log('✅ Exercise A7 - Inline Styles:');
console.log(elementA7);
console.log('Styles:', elementA7.props.style);
console.log('---');

// Test Exercise A8
console.log('✅ Exercise A8 - Fragment:');
const infoElement = Info();
console.log(infoElement);
console.log('Fragment Children Count:', infoElement.props.children.length);