import { useState } from "react";

export default function TypingIndicator(){
  const [typing,setTyping] = useState(false);

  return typing ? <p>Someone is typing...</p> : null;
}
