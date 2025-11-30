function Status({ isOnline }) {
  return (
    <div>
      {isOnline ? <p>User is online</p> : <p>User is offline</p>}
    </div>
  );
}