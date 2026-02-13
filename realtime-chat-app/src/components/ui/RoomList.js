export default function RoomList({ setRoom }) {
  const rooms = ["General","Tech","Gaming","Study"];

  return (
    <div>
      {rooms.map(r => (
        <div
          key={r}
          className="room"
          onClick={() => setRoom(r)}
        >
          {r}
        </div>
      ))}
    </div>
  );
}
