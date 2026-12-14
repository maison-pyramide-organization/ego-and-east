// Accordion.tsx
import { useEffect, useRef, useState } from "react";
import s from "./_s.module.scss";

export default function Accordion(props) {
  const { service, open, toggle } = props;
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const mq = window.matchMedia("(width < 770px)");
    const isMobile = mq.matches;

    if (isMobile) {
      setHeight(open ? 350 : 0);
    } else {
      setHeight(open ? 350 : 0);
    }
  }, [open]);

  return (
    <div className={`${s.acc} ${open ? s.active : ""}`}>
      <div className={s.acc_h}>
        <button type="button" onClick={toggle} aria-expanded={open}>
          <span>{service.id}</span>
          <h3>{service.name}</h3>
        </button>
      </div>

      <div className={s.acc_b_} style={{ height }}>
        <div className={s.acc_b} ref={contentRef}>
          <figure className={`${open ? s.active : ""}`}>
            <img src={service.image} alt="" />
          </figure>
          <div>
            <p>{service.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
