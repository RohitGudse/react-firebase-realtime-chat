import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function MessageInput({ room }) {
  const [text,setText] = useState("");

  const send = async e =>{
    e.preventDefault();
    if(!text) return;

    await addDoc(
      collection(db,"rooms",room,"messages"),
      {
        text,
        user:"User",
        time:new Date().toLocaleTimeString(),
        createdAt:serverTimestamp()
      }
    );

    setText("");
  };

  return (
    <form onSubmit={send}>
      <input
        value={text}
        onChange={e=>setText(e.target.value)}
        placeholder="Type message..."
      />
    </form>
  );
}
