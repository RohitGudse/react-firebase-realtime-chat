import RoomList from "./RoomList";

export default function Sidebar({ setRoom }) {
  return (
    <div className="sidebar">
      <RoomList setRoom={setRoom}/>
    </div>
  );
}
