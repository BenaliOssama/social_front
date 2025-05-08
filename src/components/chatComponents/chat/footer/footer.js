import styles from "./footer.module.css";
import Button from "./button/button";

import { useWebSocket } from "@/context/wsContext";
import { useUser } from "@/context/userContext";

export default function Footer({ id, setMessage, setMessages, message, messages, scroll, setScroll }) {
  const { user } = useUser();
  const ws = useWebSocket();

  const handleSend = () => {
    if (message.trim() === "") return; // Do nothing if message is empty
    const pack = {
      to: id,
      text: message,
      created_at: new Date().toISOString(),
    };
    ws.send(JSON.stringify(pack));

    setMessages([
      ...messages,
      {
        created_at: new Date().toISOString(),
        from: user.myID,
        text: message,
        to: id,
      },
    ]);
    setScroll(!scroll)
    setMessage(""); // Clear input field
  };
  return (
    <div className={styles.footer}>
      <div className={styles.inputContainer}>
        <input
          className={styles.inputMessage}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />
        <Button onClick={handleSend} />
      </div>
    </div>
  );
}
