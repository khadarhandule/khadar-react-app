function Dashboard({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <h2>Welcome Admin</h2> : <h2>Welcome User</h2>}
      {isLoggedIn ? <p>yes true</p>: <p>no false</p>}
    </div>
  );
}

export default Dashboard;
