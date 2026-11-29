
"use client";

import { useState } from "react";
import RoomTour from "./RoomTour";
import RoomFinder from "./RoomFinder";
import AashaConcierge from "./AashaConcierge";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  Wifi,
  Utensils,
  Wind,
  Shirt,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const residences = [
  {
    name: "The student experience",
    location: "ROOM TO GROW",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    number: "01",
  },
  {
    name: "Your everyday space",
    location: "MADE FOR COMFORT",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    number: "02",
  },
  {
    name: "Find your community",
    location: "LIFE BEYOND THE ROOM",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85",
    number: "03",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Safety comes first",
    text: "Security-focused living environments.",
  },
  {
    icon: Utensils,
    title: "Food & everyday care",
    text: "Dining designed around daily routines.",
  },
  {
    icon: Wifi,
    title: "Always connected",
    text: "Connectivity for study and downtime.",
  },
  {
    icon: Wind,
    title: "Comfortable spaces",
    text: "Rooms designed for rest and focus.",
  },
  {
    icon: Shirt,
    title: "Everyday convenience",
    text: "Practical services that make life easier.",
  },
  {
    icon: MapPin,
    title: "Connected locations",
    text: "Explore accommodation near your campus.",
  },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [enquiry, setEnquiry] = useState(false);
  const [success, setSuccess] = useState(false);
  const [enquiryProperty, setEnquiryProperty] = useState("");
  const [selectedTour, setSelectedTour] = useState<string | null>(null);

  // Opens the callback form, optionally with a selected hostel.
  function openEnquiry(property?: string) {
    setSuccess(false);
    setEnquiryProperty(property || "");
    setMenu(false);
    setEnquiry(true);
  }

  function closeEnquiry() {
    setEnquiry(false);
    setSuccess(false);
    setEnquiryProperty("");
  }

  return (
    <main className="aasha">
      {/* NAVIGATION */}
      <header className="aasha-nav">
        <a href="#" className="aasha-logo">
          <span>
            AASHA<span className="logo-dot">.</span>
          </span>
          <small>STUDENT LIVING</small>
        </a>

        <nav className="nav-links">
          <a href="#story">Our story</a>
          <a href="#spaces">The experience</a>
          <a href="#essentials">Everyday living</a>
          <a href="#parents">For parents</a>
        </nav>

        <button className="nav-enquire" onClick={() => openEnquiry()}>
          LET'S TALK <ArrowUpRight size={16} />
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      {menu && (
        <nav className="mobile-nav">
          <a href="#story" onClick={() => setMenu(false)}>
            Our story
          </a>
          <a href="#spaces" onClick={() => setMenu(false)}>
            The experience
          </a>
          <a href="#essentials" onClick={() => setMenu(false)}>
            Everyday living
          </a>
          <a href="#parents" onClick={() => setMenu(false)}>
            For parents
          </a>
          <button onClick={() => openEnquiry()}>
            Request a callback <ArrowUpRight size={17} />
          </button>
        </nav>
      )}

      {/* HERO */}
      <section className="new-hero">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />

        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="lime-dot" /> A NEW CHAPTER STARTS HERE
          </div>

          <h1>
            Find your
            <br />
            space<span className="hero-star">✳</span>
            <br />
            <em>own your</em>
            <br />
            future<span className="lime-period">.</span>
          </h1>

          <div className="hero-bottom-copy">
            <p>
              More than a place to stay. A place to discover
              yourself, find your people and make your next
              chapter count.
            </p>

            <a href="#spaces" className="hero-discover">
              EXPLORE THE AASHA EXPERIENCE
              <span>
                <ArrowDownRight size={20} />
              </span>
            </a>
          </div>
        </div>

        <div className="hero-photo-area">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
              alt="Contemporary shared living space"
            />
            <div className="photo-overlay" />
            <span className="photo-tag">
              A PLACE TO CALL YOUR OWN / 01
            </span>
          </div>

          <div className="hero-photo-small">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=85"
              alt="Study and community space"
            />
          </div>

          <div className="hero-sticker">
            <span>LIVE</span>
            <span>YOUR</span>
            <strong>WAY.</strong>
          </div>

          <div className="hero-side-note">
            ASPIRE. ACHIEVE. REPEAT.
          </div>
        </div>

        <div className="hero-bottomline">
          <span>THE HOME OF SUCCESS</span>
          <span>01 — STUDENT LIVING, REIMAGINED</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="brand-strip">
        <span>YOUR AMBITION</span>
        <b>+</b>
        <span>YOUR PEOPLE</span>
        <b>+</b>
        <span>YOUR PLACE</span>
        <b className="strip-lime">=</b>
        <strong>AASHA.</strong>
      </section>

      {/* ROOM FINDER */}
      <RoomFinder
        onTour={(property) => setSelectedTour(property)}
        onEnquire={(property) => openEnquiry(property)}
      />

      {/* STORY */}
      <section className="story-section" id="story">
        <div className="section-eyebrow">
          <span>01</span> THE AASHA POINT OF VIEW
        </div>

        <div className="story-layout">
          <h2>
            Life doesn't
            <br />
            happen in
            <br />
            <span>four walls.</span>
          </h2>

          <div className="story-right">
            <div className="story-symbol">✳</div>

            <p className="story-lead">
              It happens in the conversations, the late-night ideas,
              the friendships and the little moments that become
              the big memories.
            </p>

            <p>
              Your student years are a journey of becoming.
              Where you live should make that journey feel more
              comfortable, connected and full of possibility.
            </p>

            <a href="#spaces" className="text-link">
              GET TO KNOW AASHA <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="spaces-section" id="spaces">
        <div className="spaces-heading">
          <div>
            <div className="section-eyebrow">
              <span>02</span> MORE THAN A ROOM
            </div>
            <h2>
              Make space
              <br />
              <em>for life.</em>
            </h2>
          </div>

          <p>
            The best student experience is made of many things.
            Discover the spaces and everyday moments that
            make a place feel like yours.
          </p>
        </div>

        <div className="experience-grid">
          {residences.map((item, index) => (
            <article
              className={`experience-card card-${index + 1}`}
              key={item.number}
            >
              <div className="experience-image">
                <img src={item.image} alt={item.name} />
                <span className="experience-number">
                  {item.number}
                </span>
                <span className="experience-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>

              <div className="experience-meta">
                {item.location}
              </div>
              <h3>{item.name}</h3>
            </article>
          ))}
        </div>

        <p className="content-note">
          Photography is illustrative. Actual Aasha property images
          and verified branch details will be added.
        </p>
      </section>

      {/* BIG STATEMENT */}
      <section className="statement-section">
        <div className="statement-top">
          <span>THE AASHA DIFFERENCE</span>
          <span>03 / EVERYDAY MATTERS</span>
        </div>

        <h2>
          Not just staying.
          <br />
          <span>Belonging.</span>
        </h2>

        <div className="statement-bottom">
          <span className="statement-flower">✳</span>
          <p>
            A thoughtful environment can make all the difference.
            Aasha brings together the essentials of student living
            so you can focus on what comes next.
          </p>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="essentials-section" id="essentials">
        <div className="section-eyebrow">
          <span>04</span> THE EVERYDAY ESSENTIALS
        </div>

        <div className="essentials-heading">
          <h2>
            Little things.
            <br />
            <em>Big difference.</em>
          </h2>
          <p>
            Comfort is not one big thing. It's all the little things
            working together.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article className="benefit" key={title}>
              <span className="benefit-index">
                0{index + 1}
              </span>
              <div className="benefit-icon">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <p className="content-note">
          Facilities and services may vary by branch. Confirm details
          with Aasha's team.
        </p>
      </section>

      {/* PARENTS */}
      <section className="parent-section" id="parents">
        <div className="parent-left">
          <div className="section-eyebrow">
            <span>05</span> FOR THE PEOPLE WHO CARE
          </div>

          <h2>
            Their new
            <br />
            beginning.
            <br />
            <em>Your peace.</em>
          </h2>
        </div>

        <div className="parent-right">
          <div className="parent-mark">
            A<span>.</span>
          </div>

          <p>
            Choosing a student residence is a family decision.
            We understand the trust behind it. Speak with our team
            about accommodation, facilities and the questions
            that matter to you.
          </p>

          <button
            className="parent-button"
            onClick={() => openEnquiry()}
          >
            REQUEST A CALLBACK <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="new-footer">
        <div className="footer-main">
          <div>
            <a href="#" className="footer-logo">
              AASHA<span>.</span>
            </a>
            <p>Find your space. Shape your future.</p>
          </div>

          <div className="footer-menu">
            <span>EXPLORE</span>
            <a href="#story">Our story</a>
            <a href="#spaces">The experience</a>
            <a href="#essentials">Everyday living</a>
            <a href="#parents">For parents</a>
          </div>

          <div className="footer-menu">
            <span>START A CONVERSATION</span>
            <button onClick={() => openEnquiry()}>
              Request a callback <ArrowUpRight size={16} />
            </button>
            <a
              href="https://www.aashahostels.com/"
              target="_blank"
              rel="noreferrer"
            >
              Current Aasha website ↗
            </a>
          </div>
        </div>

        <div className="footer-legal">
          <span>© 2026 AASHA STUDENT LIVING</span>
          <span>ASPIRE. ACHIEVE.</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
      </footer>

      {/* CALLBACK FORM */}
      {enquiry && (
        <div
          className="enquiry-backdrop"
          onClick={closeEnquiry}
        >
          <div
            className="enquiry-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="enquiry-close"
              onClick={closeEnquiry}
              aria-label="Close"
            >
              <X />
            </button>

            {success ? (
              <div className="enquiry-success">
                <CheckCircle2 size={45} />
                <span className="section-eyebrow">
                  THANK YOU
                </span>
                <h2>
                  We'll be
                  <br />
                  <em>in touch.</em>
                </h2>
                <p>
                  Your details have been captured in this prototype.
                </p>
                <button onClick={closeEnquiry}>CLOSE</button>
              </div>
            ) : (
              <>
                <div className="section-eyebrow">
                  LET'S GET YOU STARTED
                </div>

                <h2>
                  Let's talk
                  <br />
                  <em>about home.</em>
                </h2>

                <p className="enquiry-intro">
                  Share a few details and Aasha's team can call you back.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSuccess(true);
                  }}
                  className="callback-form"
                >
                  {/* AUTOMATICALLY SELECTED HOSTEL */}
                  {enquiryProperty && (
                    <label>
                      Selected residence
                      <input
                        value={enquiryProperty}
                        readOnly
                      />
                    </label>
                  )}

                  <div className="form-row">
                    <label>
                      Parent / Guardian name
                      <input required placeholder="Full name" />
                    </label>

                    <label>
                      Mobile number
                      <input
                        required
                        type="tel"
                        pattern="[0-9+\-\s]{10,15}"
                        placeholder="+91 00000 00000"
                      />
                    </label>
                  </div>

                  <div className="form-row">
                    <label>
                      Student name
                      <input required placeholder="Student's name" />
                    </label>

                    <label>
                      Student's college
                      <input required placeholder="College / university" />
                    </label>
                  </div>

                  <div className="form-row">
                    <label>
                      Preferred city / branch
                      <input required placeholder="Preferred location" />
                    </label>

                    <label>
                      Accommodation type
                      <select required defaultValue="">
                        <option value="" disabled>
                          Select type
                        </option>
                        <option>Boys Hostel</option>
                        <option>Girls Hostel</option>
                        <option>PG Accommodation</option>
                      </select>
                    </label>
                  </div>

                  <div className="form-row">
                    <label>
                      Room preference
                      <select required defaultValue="">
                        <option value="" disabled>
                          Select room
                        </option>
                        <option>Single sharing</option>
                        <option>Double sharing</option>
                        <option>Triple sharing</option>
                      </select>
                    </label>

                    <label>
                      Monthly budget
                      <select required defaultValue="">
                        <option value="" disabled>
                          Select budget
                        </option>
                        <option>Below ₹7,000</option>
                        <option>₹7,000 – ₹10,000</option>
                        <option>₹10,000 – ₹15,000</option>
                        <option>₹15,000 – ₹20,000</option>
                        <option>Above ₹20,000</option>
                      </select>
                    </label>
                  </div>

                  <label>
                    Expected move-in date
                    <input type="date" />
                  </label>

                  <label>
                    Additional message
                    <textarea
                      rows={3}
                      placeholder="Anything else you'd like us to know?"
                    />
                  </label>

                  <button
                    type="submit"
                    className="callback-submit"
                  >
                    SEND CALLBACK REQUEST <ArrowRight size={17} />
                  </button>

                  <small className="form-warning">
                    Demonstration only — this form is not yet connected
                    to Aasha's team.
                  </small>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* 360° TOUR */}
      {selectedTour && (
        <RoomTour
          property={selectedTour}
          onClose={() => setSelectedTour(null)}
        />
      )}
      <AashaConcierge />
    </main>
  );
}
