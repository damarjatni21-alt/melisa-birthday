import { useState } from "react";
import { motion } from "framer-motion";

export default function PasswordScreen({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [wrong, setWrong] = useState(false);

  const handleSubmit = () => {
    if (password === "18092024") {
      onUnlock();
    } else {
      setWrong(true);

      setTimeout(() => {
        setWrong(false);
      }, 500);
    }
  };

  return (
    <div className="password-screen">
      <motion.div
        animate={
          wrong
            ? { x: [-10, 10, -10, 10, 0] }
            : { x: 0 }
        }
        className="password-box"
      >
        <img
          src="/images/nailong.png"
          className="nailong-password"
        />

        <h1>💌 Secret For Melisa</h1>

        <p>Enter our special date</p>

        <input
          type="password"
          placeholder="18092024"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleSubmit}>
          Open My Heart 💖
        </button>
      </motion.div>
    </div>
  );
}