import { useEffect, useState } from "react";
import { getWebApp, getUser, haptic, isTelegram } from "./telegram";

export default function App() {
  const [count, setCount] = useState(0);
  const user = getUser();
  const wa = getWebApp();

  useEffect(() => {
    const bb = wa?.BackButton;
    if (bb) {
      const handler = () => window.history.back();
      bb.onClick(handler);
      bb.show();
      return () => bb.offClick(handler);
    }
  }, [wa]);

  const increment = () => {
    setCount((c) => c + 1);
    haptic("medium");
    wa?.MainButton.setText(`Count: ${count + 1}`);
    wa?.MainButton.show();
  };

  return (
    <div className="container">
      <h1>Telegram Mini App</h1>
      <div className="card">
        <p>{isTelegram() ? `Hello, ${user?.first_name ?? "user"}!` : "Open in Telegram"}</p>
        <p>Count: {count}</p>
        <button className="btn" onClick={increment}>Increment</button>
      </div>
      <div className="card">
        <p>Platform: {wa?.platform ?? "web"}</p>
        <p>Color scheme: {wa?.colorScheme ?? "light"}</p>
        <p>Viewport: {wa?.viewportHeight ?? 0}px</p>
      </div>
    </div>
  );
}