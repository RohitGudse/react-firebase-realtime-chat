import { useState } from "react";
import Navbar from "./components/ui/Navbar";
import Sidebar from "./components/ui/Sidebar";
import ChatRoom from "./components/chat/ChatRoom";

function App(){
  const [room,setRoom] = useState("General");

  return (
    <div className="app">
      <Navbar/>
      <div className="layout">
        <Sidebar setRoom={setRoom}/>
        <ChatRoom room={room}/>
      </div>
    </div>
  );
}

export default App;
