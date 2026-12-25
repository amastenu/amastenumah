import Image from "next/image";
import ContactForm from "../../components/ContactForm";
import "./csw.css";

export const metadata = {
  title: "Customer Service Week 2026 — Book Amas Tenumah",
  description:
    "Oct 5–9, 2026. Book keynote speaker Amas Tenumah, author of HOLD, for your Customer Service Week. In-person, live-virtual, and full CSW packages.",
  alternates: { canonical: "/csw" },
  openGraph: {
    title: "Customer Service Week 2026 — Book Amas Tenumah",
    description:
      "Oct 5–9, 2026. Book keynote speaker Amas Tenumah, author of HOLD, for your Customer Service Week. In-person, live-virtual, and full CSW packages.",
    images: ["/og-image.jpg"],
    url: "/csw",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Service Week 2026 — Book Amas Tenumah",
    description:
      "Oct 5–9, 2026. Book keynote speaker Amas Tenumah, author of HOLD, for your Customer Service Week.",
    images: ["/og-image.jpg"],
  },
};

export default function Page() {
  return (
    <main id="content" className="csw-page">
      <header className="csw-hero">
        <div className="csw-wrap">
          <p className="csw-eyebrow">Customer Service Week · October 5–9, 2026</p>
          <h1>
            Who&rsquo;s talking to <em>your team</em> that week?
          </h1>
          <p className="csw-sub">
            Your frontline is having the hardest year of their careers — AI headlines telling them they&rsquo;re replaceable, customers
            angrier than ever. This is the one week the calendar hands you to answer that out loud. Make it count.
          </p>
          <a className="csw-cta" href="#book">
            Check availability for your date
          </a>

          <div className="csw-datestrip" aria-label="Customer Service Week dates">
            <div className="csw-day">
              <div className="csw-dow">Mon</div>
              <div className="csw-num">05</div>
            </div>
            <div className="csw-day">
              <div className="csw-dow">Tue</div>
              <div className="csw-num">06</div>
            </div>
            <div className="csw-day csw-hot">
              <div className="csw-dow">Wed</div>
              <div className="csw-num">07</div>
            </div>
            <div className="csw-day">
              <div className="csw-dow">Thu</div>
              <div className="csw-num">08</div>
            </div>
            <div className="csw-day">
              <div className="csw-dow">Fri</div>
              <div className="csw-num">09</div>
            </div>
          </div>
          <p className="csw-strip-cap">One week. Limited rooms. Virtual slots go last.</p>

          <div className="csw-media">
            <p>As featured on</p>
            <div className="csw-logos">
              <span>NBC News</span>
              <span>NPR</span>
              <span>The Atlantic</span>
              <span>CBC Marketplace</span>
              <span>Fortune</span>
            </div>
          </div>
        </div>
      </header>

      <section className="csw-section">
        <div className="csw-wrap">
          <p className="csw-kicker">Why this year is different</p>
          <h2>A pizza party won&rsquo;t cover it in 2026</h2>
          <p className="csw-lede">
            Customer Service Week was built to celebrate the people who answer the phones, work the counters, and absorb the anger the
            company created. This year, celebration alone rings hollow. Your people need someone to tell them the truth about this
            industry — and where they fit in what comes next.
          </p>
          <div className="csw-truths">
            <div className="csw-truth">
              <h3>The AI anxiety is real</h3>
              <p>
                Your team reads the same headlines you do. Someone needs to explain, credibly, why judgment, empathy, and recovery are
                the skills no bot replaces — and mean it.
              </p>
            </div>
            <div className="csw-truth">
              <h3>Customers are angrier</h3>
              <p>
                Service friction across every industry has pushed customer hostility to record levels, and your frontline absorbs all of
                it. Acknowledging that out loud is the beginning of morale.
              </p>
            </div>
            <div className="csw-truth">
              <h3>Morale is retention</h3>
              <p>
                What your team hears during CSW shapes the two quarters that follow. Frontline turnover is one of the most expensive
                lines in your budget wearing a disguise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="csw-section csw-talk">
        <div className="csw-wrap">
          <p className="csw-kicker">The keynote</p>
          <div className="csw-talk-grid">
            <div>
              <h2>An outsider who spent 25 years inside</h2>
              <p className="csw-talk-title">
                &ldquo;The Customer Service Revolt: Why Your Best People Are Your Best Strategy&rdquo;
              </p>
              <p className="csw-lede">
                Amas Tenumah ran contact centers for global brands for 25 years before writing the book on why service breaks. He can
                say things to your team — and about this industry — that no internal executive can. The result honors the frontline
                while challenging the leadership, in one talk.
              </p>
            </div>
            <div className="csw-agenda">
              <div>
                <h4>The room laughs</h4>
                <p>Amas is genuinely funny about a subject everyone in the room has suffered through. The laughter is the door.</p>
              </div>
              <div>
                <h4>The room feels seen</h4>
                <p>Why frontline work is the most underrated strategic asset in the building — with the receipts to prove it.</p>
              </div>
              <div>
                <h4>The room leaves changed</h4>
                <p>
                  A frank, hopeful case for where human service is headed in the AI era, and why the people in the chairs are the ones
                  who win.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="csw-section csw-tickets-sec">
        <div className="csw-wrap">
          <p className="csw-kicker">Three ways to book the week</p>
          <h2>Now serving: your team</h2>
          <div className="csw-tickets">
            <div className="csw-ticket">
              <div className="csw-ticket-head">
                <p className="csw-serving">Ticket 01</p>
                <h3>In-Person Keynote</h3>
              </div>
              <div className="csw-ticket-body">
                <p>Amas on your stage, your site, your people. The full 60-minute keynote plus audience Q&A.</p>
                <ul>
                  <li>60-minute keynote + Q&A</li>
                  <li>Tailored to your industry & metrics</li>
                  <li>Leadership debrief available</li>
                </ul>
                <div className="csw-ticket-cta">
                  <a href="#book">Ask about this date</a>
                </div>
              </div>
            </div>
            <div className="csw-ticket csw-featured">
              <span className="csw-badge">Most booked</span>
              <div className="csw-ticket-head">
                <p className="csw-serving">Ticket 02</p>
                <h3>Live-Virtual Keynote</h3>
              </div>
              <div className="csw-ticket-body">
                <p>
                  The same talk, broadcast live from Amas&rsquo;s studio to your distributed teams — every site, every shift, one
                  moment.
                </p>
                <ul>
                  <li>45–60 minutes, live & interactive</li>
                  <li>Perfect for multi-site care teams</li>
                  <li>The most flexible way in during a sold-out week</li>
                </ul>
                <div className="csw-ticket-cta">
                  <a href="#book">Ask about this date</a>
                </div>
              </div>
            </div>
            <div className="csw-ticket">
              <div className="csw-ticket-head">
                <p className="csw-serving">Ticket 03</p>
                <h3>The CSW Package</h3>
              </div>
              <div className="csw-ticket-body">
                <p>
                  The full week, covered: a live keynote plus a rally video your team can replay at every shift huddle, all week long.
                </p>
                <ul>
                  <li>Live-virtual keynote</li>
                  <li>Custom recorded rally video</li>
                  <li>
                    Signed copies of <i>HOLD</i> for team awards
                  </li>
                </ul>
                <div className="csw-ticket-cta">
                  <a href="#book">Ask about this date</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="csw-section">
        <div className="csw-wrap">
          <div className="csw-about-grid">
            <div className="csw-headshot">
              <Image
                src="/images/Amas stage red background.png"
                alt="Amas Tenumah delivering a keynote on stage against a red curtain backdrop"
                fill
                sizes="(max-width: 860px) 90vw, 480px"
                style={{ objectFit: "cover", objectPosition: "22% 30%" }}
                unoptimized
              />
            </div>
            <div>
              <p className="csw-kicker">About the speaker</p>
              <h2>Amas Tenumah</h2>
              <p className="csw-lede">
                Author, keynote speaker, and one of the most quoted voices on why customer service breaks — and how to fix it.
              </p>
              <div className="csw-creds">
                <div className="csw-cred">
                  <b>25</b>
                  <span>years leading contact centers for global consumer brands</span>
                </div>
                <div className="csw-cred">
                  <b>02</b>
                  <span>
                    books, including <i>HOLD: The Suffering Economy of Customer Service</i>
                  </span>
                </div>
                <div className="csw-cred">
                  <b>01</b>
                  <span>
                    podcast — <i>The Contact Center Show</i>
                  </span>
                </div>
                <div className="csw-cred">
                  <b>05</b>
                  <span>national media outlets on speed dial: NBC, NPR, The Atlantic, CBC, Fortune</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="csw-closer">
        <div className="csw-wrap">
          <h2>
            One week. <em>One voice</em> they&rsquo;ll remember.
          </h2>
          <p>
            October 5–9 books up fast, and in-person dates go first. Tell us your date and format, and you&rsquo;ll hear back within
            one business day.
          </p>
          <div className="csw-closer-form">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
