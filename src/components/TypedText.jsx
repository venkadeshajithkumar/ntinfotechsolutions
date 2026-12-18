import { useEffect, useState } from 'react';

const PHRASES = [
  'Expert IT Repairs & Support.',
  'Tailored Network Solutions.',
  'Secure Cybersecurity Services.',
  'Custom Software Development.',
  '24×7 Remote Assistance.',
];

/** Typewriter loop: types, holds 2s, deletes, moves to next phrase. */
export default function TypedText() {
  const [text, setText] = useState('');
  useEffect(() => {
    let p = 0, c = 0, deleting = false, t;
    const loop = () => {
      const cur = PHRASES[p];
      if (deleting) { setText(cur.substring(0, c - 1)); c--; }
      else { setText(cur.substring(0, c + 1)); c++; }
      let delay = deleting ? 50 : 80;
      if (!deleting && c === cur.length) { delay = 2000; deleting = true; }
      else if (deleting && c === 0) { deleting = false; p = (p + 1) % PHRASES.length; delay = 400; }
      t = setTimeout(loop, delay);
    };
    t = setTimeout(loop, 1200);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <span id="typed-text">{text}</span>
      <span className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-accent [animation:blink_1s_steps(1)_infinite]" aria-hidden="true" />
    </>
  );
}
