import { useEffect, useState } from "react";

export default function Letter() {
  const fullText =
    `Happy Birthday Sayangku 💗

Thank you for every laugh,
every random moment,
every beautiful memory
that we created together.

Thank you for staying,
for understanding me,
for making my days feel softer.

I hope today brings
you happiness, warmth,
and so many smiles.

No matter what happens,
I’m grateful I met you.

And if I had to choose again,
I would still choose you ❤️`;

  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;

      if (i > fullText.length) {
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="letter-section">
      <div className="letter-card paper-style">
        <img
          src="/images/nailong.png"
          className="mini-nailong"
        />

        <h1>For Melisa 💌</h1>

        <p className="typing-text">
          {text}
        </p>
      </div>
    </section>
  );
}