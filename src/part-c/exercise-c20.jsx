function NameInput() {
  const [name, setName] = React.useState("");

  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Hello, {name}</p>
    </div>
  );
}