function handleSelect(id) {
  console.log("Selected id:", id);
}

// In JSX:
<button onClick={() => handleSelect(5)}>
  Select student
</button>