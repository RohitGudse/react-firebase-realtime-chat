import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import TypingIndicator from "./TypingIndicator";
import AnimatedWrapper from "../ui/AnimatedWrapper";

export default function ChatRoom({ room }) {
  return (
    <AnimatedWrapper>
      <div className="chatRoom">
        <h3>{room}</h3>
        <MessageList room={room}/>
        <TypingIndicator/>
        <MessageInput room={room}/>
      </div>
    </AnimatedWrapper>
  );
}
