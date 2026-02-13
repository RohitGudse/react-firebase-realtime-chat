import { motion } from "framer-motion";

export default function MessageItem({ msg }) {
  return (
    <motion.div
      initial={{scale:0}}
      animate={{scale:1}}
      className="message"
    >
      <b>{msg.user}</b>
      <p>{msg.text}</p>
      <small>{msg.time}</small>
    </motion.div>
  );
}
