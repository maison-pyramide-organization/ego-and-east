import s from "./_s.module.scss";
import { useLocation } from "react-router-dom";
import { ReactComponent as LogoI } from "@a/b-logo.svg";
import { ReactComponent as MpgLogoI } from "@a/icons/mpg-logo-b.svg";

export default function Footer() {
  const { pathname } = useLocation();

  const isTalentsPage =
    pathname.startsWith("/talents/") && pathname !== "/talents";

  if (isTalentsPage) return null;

  return (
    <footer id="f" className={s.f}>
      <div className={s.f_l}>
        <div className={`${s.f_so} m-o`}>
          <a target="_blank" href="https://www.instagram.com/egoandeast">
            INSTAGRAM
          </a>
          <span>/</span>
          <a target="_blank" href="https://www.linkedin.com/company/ego-east/">
            LINKEDIN
          </a>
        </div>
        <div className={s.f_lo}>
          <LogoI />
        </div>

        <p className="d-o">©2026 ALL RIGHTS RESERVED</p>
      </div>

      {/*  */}

      <div className={s.f_r}>
        <div className={`${s.f_so} d-o`}>
          <a target="_blank" href="https://www.instagram.com/egoandeast">
            INSTAGRAM
          </a>
          <span>/</span>
          <a target="_blank" href="https://www.linkedin.com/company/ego-east/">
            LINKEDIN
          </a>
        </div>

        <p className="m-o">©2026 ALL RIGHTS RESERVED</p>

        <a href="https://www.maisonpyramidegroup.com/" target="_blank">
          <MpgLogoI />
        </a>
      </div>
    </footer>
  );
}
