import s from "./_s.module.scss";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const isPortrait =
    typeof window !== "undefined"
      ? window.innerHeight > window.innerWidth
      : false;

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#he-s",
        start: "top top",
        // end: "bottom bottom",
        end: "bottom bottom",
        scrub: true,
        pin: "#hero",
        pinSpacing: false,
      },
    });
    tl.to("#vid", {
      y: "-40rem",
      width: isPortrait ? "250rem" : "800rem",
      height: "450rem",
      ease: "none",
      duration: 2,
    });

    tl.from("#hero p", {
      opacity: 0,
      ease: "power3.inOut",
      duration: 0.5,
    });

    tl.from(
      "#hero h1",
      {
        opacity: 0,
        ease: "power3.inOut",
        duration: 0.5,
      },
      // "<",
    );

    gsap.from("#h", {
      autoAlpha: 0,
      duration: 0.1,
      scrollTrigger: {
        trigger: "#he-s",
        start: "center center",
        // markers: true,
        toggleActions: "play none play reverse",
      },
    });
  });

  return (
    <>
      <section id="he-s" className={s.s}>
        <div id="hero" className={s.hero}>
          <figure id="vid">
            {/* <video src="/vids/he-d.mp4" autoPlay playsInline loop muted /> */}
            <video
              preload="true"
              autoPlay={true}
              muted={true}
              loop={true}
              playsInline={true}
              src={isPortrait ? "/vids/he-m.mp4" : "/vids/he-d.mp4"}
            ></video>
          </figure>

          <h1>
            WE CONNECT TOP GLOBAL LUXURY, BEAUTY AND FASHION BRANDS WITH THE
            MOST COMPELLING CELEBRITIES, ACTORS, MUSICIANS, CREATIVES AND
            INFLUENCERS IN THE MIDDLE EAST – AND BEYOND.
          </h1>
        </div>
      </section>
    </>
  );
}
