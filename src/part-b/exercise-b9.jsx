function Counter() {
  const handleClick = () => {
    // Handle click logic
    console.log('Button clicked!');
  };
  
  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}