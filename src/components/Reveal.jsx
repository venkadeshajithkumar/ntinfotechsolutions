import { useReveal } from '../hooks.js';

/** Scroll-reveal wrapper. `delay` (seconds) staggers siblings. */
export default function Reveal({ as: Tag = 'div', from = 'up', delay = 0, className = '', style, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      data-from={from}
      className={`reveal ${visible ? 'visible' : ''} ${className}`}
      style={{ ...(delay ? { transitionDelay: `${delay}s` } : null), ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
