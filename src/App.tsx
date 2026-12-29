import { useState } from "react";
import { tipAt, tips } from "./tips";

export default function App() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(tipAt(0));

  function next() {
    const nextIndex = Math.min(index + 1, tips.length - 1);
    setIndex(nextIndex);
    setShown(tipAt(nextIndex));
  }

  return (
    <main>
      <h1>Trip tips</h1>
      <p>Small tips for a short trip, one at a time.</p>
      <p>{shown}</p>
      <button onClick={next} disabled={index >= tips.length - 1}>Next tip</button>
    </main>
  );
}
