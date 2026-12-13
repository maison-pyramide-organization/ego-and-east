import s from "./_s.module.scss";
import aboutI from "@a/images/ab.png";

export default function About() {
  return (
    <>
      <div className={s.p}>
        <main className={s.m}>
          <div>
            <h1>THE BUSINESS OF TALENT</h1>
            <figure>
              <img src={aboutI} alt="" />
            </figure>
          </div>
          <div>
            <p>
              <b>Ego & East</b> is a leader in Talent Management and Brand
              Partnerships. Founded in 2016, it cemented its presence in the
              Middle East as the most sought after representation for creators,
              celebrities, actors, musicians and influencers across luxury
              Fashion, Beauty, Lifestyle and Entertainment sectors.
              <br />
              <br />
              In 2022, Ego & East marked a significant milestone through its
              bold merger with Maison Pyramide Group, strengthening its
              international network and expanding its commercial reach.
              <br />
              <br />
              With presence across the region from Dubai, Riyadh and Cairo,
              today the agency specialises in capabilities spanning:
              <br />
              <br />
              <ul>
                <li>Talent Management</li>
                <li>Celebrity & Creator Bookings</li>
                <li>Talent & influencer Casting</li>
                <li>Brand Partnerships</li>
                <li>Talent Brand Strategy</li>
                <li>Digital Presence Strategy</li>
                <li>Influencer Marketing</li>
              </ul>
            </p>

            <p>
              <b>
                REEM & NATALYA KANJ,
                <br />
                FOUNDERS OF EGO & EAST.
              </b>
              <br />
              <br />
              With over 15 years of experience in the fashion, beauty and
              entertainment industries, sisters Reem and Natalya Kanj founded
              Ego & East in 2016 with a shared vision to bring a more
              considered, commercially driven approach to talent representation
              in the Middle East.
              <br />
              <br />
              Their combined experience across London and the MENA region has
              shaped the agency's method to business, pairing an extensive
              international network with a personal understanding of the talent
              and brands they work with.
              <br />
              <br />
              Known for their mindful yet tenacious approach, the founders have
              been featured in leading publications including Vogue Business,
              Listed as Forbes ‘Top 10 Talent Managers’ and noted as one of
              Billboard’s ‘40 under 40’. They have also been invited to share
              their industry expertise at leading fashion and design
              institutions such as Istituto Marangoni and University of the
              Arts. London.
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
