const user = {
  name: "Aida",
  age: 19,
  group: "FE-01"
};

function UserProfile({ name, age, group }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Age: {age}, Group: {group}</p>
    </div>
  );
}

// Using spread props:
<>
  <UserProfile {...user} />

  {/* Using explicit props (equivalent): */}
  <UserProfile name={user.name} age={user.age} group={user.group} />
</>