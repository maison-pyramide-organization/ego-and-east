import s from "./_s.module.scss";
import { useState } from "react";
import services from "@/data/services";
import Service from "./c/service";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className={s.p}>
      <section className={s.s}>
        <h2>
          OUR
          <span>SERVICES</span>
        </h2>

        <ul>
          {services.map((s) => (
            <li key={s.id}>
              <Service
                service={s}
                open={openId === s.id}
                toggle={() => setOpenId(openId === s.id ? null : s.id)}
              />
            </li>
          ))}
        </ul>

        <p>
          We connect leading global brands with influential voices through
          world-class campaigns and strategic partnerships.
        </p>
        <a href="mailto:hello@egoandeast.co" target="_blank">
          GET IN TOUCH
        </a>
      </section>
    </div>
  );
}
