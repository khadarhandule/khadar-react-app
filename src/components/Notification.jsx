function Notification({ hasMessage }) {
  return (
    <div>
      <h2>Inbox</h2>
      {hasMessage && <p>You have a new message!</p>}
    </div>
  );
}

export default Notification
