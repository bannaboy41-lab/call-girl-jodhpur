
"use client";

import { useEffect, useState } from "react";


type Profile = {
  id: string;
  name: string;
  city?: string;
  location: string;
  image: string;
  description: string;
  price?: number;
};
const cities = [
  "Jodhpur",
  "Jaipur",
  "Goa",
  "Bhopal",
  "Chandigarh",
  "Raipur",
  "Kota",
  "Pushkar",
  "Ajmer",
  "Pali",
  "Udaipur",
];

const demoProfiles: Profile[] = [
  {
    id: "demo-1",
    name: "nisha",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1602728025779-afab7389b465?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Looking for a genuine and trusted call girl service? We provide beautiful, well-mannered and independent girls for home and hotel, available round the clock. Safe, secure and fully confidential service with complete satisfaction guaranteed. Book with confidence and enjoy a memorable time.",
  },
  {
    id: "demo-2",
    name: "priya",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1729813019164-678d93319fcf?q=80&w=879&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Meet charming and friendly independent girls for a relaxing and enjoyable experience. Genuine profiles, affordable rates and complete privacy. Available for both home and hotel service at any time. Your comfort and satisfaction are our top priority..",
  },
  {
    id: "demo-3",
    name: "POOJA",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1581892428146-698b34bb14b7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Beautiful and attractive models available anytime for genuine service. Trusted, discreet and fully confidential with real profiles and fair rates. Enjoy premium companionship for home and hotel. We value your comfort, privacy and complete satisfaction above everything.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [profiles, setProfiles] = useState<Profile[]>(demoProfiles);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    async function loadProfiles() {
      try {
        const response = await fetch("/api/profiles", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load hotel listings");
        }

        const data = await response.json();

        const savedProfiles: Profile[] = Array.isArray(data.profiles)
          ? data.profiles
          : [];

        setProfiles([...demoProfiles, ...savedProfiles]);
      } catch (err) {
        console.error("Profile loading error:", err);
        setError("Saved listings could not be loaded.");
      } finally {
        setLoading(false);
      }
    }

    loadProfiles();
  }, []);

  const filteredProfiles =
  selectedCity === "All Cities"
    ? profiles
    : profiles.filter((profile) =>
        profile.city
          ? profile.city.toLowerCase() === selectedCity.toLowerCase()
          : profile.location.toLowerCase().includes(selectedCity.toLowerCase())
      );
  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          ROYAL <span>NIGHTS</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#profiles" onClick={closeMenu}>Hotels</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="gold-btn desktop-contact">
          Contact Us
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="gold-text">
            ✦ CALL GIRL JODHPUR ✦
          </span>

          <h1>
            jodhpur call girls.
            CALL;9887502418
            <br />
            <span>Royal Luxury</span>
            <br />
            In Jodhpur
          </h1>

          <p>
            Jodhpur Call Girls | Escorts in Jodhpur | Jodhpur Escort Girls Service
It is hard to imagine that when visiting the historic Blue City of Jodhpur, one should miss the charms of the desert capital, offers world-class facilities and excellent companionship. When you choose Jodhpur Call Girlsthe beautiful women are experts at bringing extraordinary experiences to those who come seeking love and sex.

Jodhpur also has its share of classy independent companions. Booking Call Girls in Jodhpur means options to please all tastes. Now whether you want a sultry seductress or a vivacious vixen, there is someone in your corner ready to deliver. Sensual massages and passionate meetings--these companions know how to make you feel moments of sheer ecstasy. A reliable Jodhpur Call Girlwill have you hooked.

The unique appeal of a Call Girl in Jodhpur and the escort services is that they are naturally charming and sophisticated. Beyond beauty, these ladies are all smart conversationalists who can hold your interest with both body and mind. But their flawless appearance, coupled with an intuitive sensuality, guarantees that each time you see them, it's like being enchanted.

Moreover, discretion is the most important thing to these Call Girl in Jodhpur. Yet they are also aware of the importance of maintaining privacy. Clients seeking Independent Call Girls in Jodhpur value this deeply. Don't worry, your experience with them will be discreet. Those who want VIP Call Girls in Jodhpur can relax without being embarrassed. We guarantee it!
          
          </p>

          <div className="hero-buttons">
            <a href="#profiles" className="gold-btn">
              Explore Hotels →
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <span className="gold-text">
          WELCOME TO JODHPUR ROYAL NIGHTS
        </span>

        <h2>Luxury Meets Comfort</h2>

        <p>
          Enjoy comfortable accommodation, quality service,
          privacy and hospitality during your stay in Jodhpur.
        </p>
      </section>

      {/* HOTEL LISTINGS */}
      <section className="profiles" id="profiles">
        <div className="section-heading">
          <span className="gold-text">DISCOVER</span>

          <h2>Featured Call Girl</h2>

          <p>
            Explore accommodation listings in Jodhpur.
          </p>
        </div>
<div className="city-filter">
  <label>Select City</label>

  <select
    value={selectedCity}
    onChange={(e) => setSelectedCity(e.target.value)}
  >
    <option value="All Cities">All Cities</option>

    {cities.map((city) => (
      <option key={city} value={city}>
        {city}
      </option>
    ))}
  </select>
</div>
        <div className="profile-grid">
          {loading ? (
            <p>Loading hotel listings...</p>
          ) : (
            <>
              {filteredProfiles.map((profile) => (
                <div className="profile-card" key={profile.id}>
                  {profile.image && (
                    <img
                      src={profile.image}
                      alt={profile.name}
                    />
                  )}

                  <div className="profile-info">
                    <span className="profile-location">
                      📍 {profile.location}
                    </span>

                    <h3>{profile.name}</h3>

                    <p>{profile.description}</p>
                    {profile.price && profile.price > 0 && (
                      <h3 className="room-price">
                        ₹{profile.price.toLocaleString("en-IN")} / Night
                      </h3>
                    )}

                    <a
                      href={`/profiles/${profile.id}`}
                      className="gold-btn"
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {error && <p>{error}</p>}
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <span className="gold-text">GET IN TOUCH</span>

Fulfil Lucid Dream of Love in Jodhpur
The eternal pursuit of love that has enraptured mankind through the ages is usually seen as a flight of fancy. But in the spare, busy space of Jodhpur itself, an unusual chance arises to love and be loved. The Call Girl at Jodhpur are the realization of desire and love that exist in your dreams, providing you with an opportunity to realize a pie-in-the-sky dream for yourself.

Our escort service jodhpur, with its beauty and spellbinding personalities, can set passion's fires ablaze in your soul. They represent the spirit of intimacy and connectedness, providing an environment in which dreams can be realized and desires satisfied. Be it a cozy evening romantic rendezvous or an adventurous excursion, our Jodhpur Call Girl are more than capable of fulfilling your fantasies.

Now picture yourself walking the high-class quarters of Jodhpur arm in arm with your beautiful escort. You enter an immortal world where time ceases to exist, and the outside world dissolves into nothingness. Each word is full of tenderness, and with each touch comes the fiery passion. At this point, you feel that love isn't only something dreamed up in your head; it is a tangible thing right there before your eyes.

Love has no borders, and our Russian Call Girls in Jodhpur are well aware of this. They value individuality and seek out unconventional regions of pleasure when offering Sexy Call Girls Service in Jodhpur. Through their sunny attitudes and personal concern for your enjoyment, they manage to put you at ease. This is why many prefer an Escort Service in Jodhpur. They guide and protect you in a gentle way. An Independent Escort in Jodhpurpermits full acceptance of your wishes.
Book our Independent Call Girl Service in Jodhpur
But in terms of finding friends and lovers to share that private emotional space, no one does it quite like the independent escort service in Jodhpur. With such a variety of girls--beautiful, intelligent and captivating Call Girl under one roof--we can guarantee satisfaction. Clients who search for Call Girls Jodhpur leave more than satisfied. Our Call Girl are meticulously screened for charm and sophistication. Booking Find Call Girls in Jodhpur means unforgettable treatment.

The booking procedure for this independent escort service in Jodhpur is very simple and will guarantee your highest discretion and convenience. Do you love a beautiful blonde with an attractive smile, or do you find it impossible to resist the sultry allure of brunette talent when choosing Jodhpur Hot Call Girls? Whatever your taste, we have just what is right for every discerning individual seeking Sexy Escort Service in Jodhpur. Their Call Girl are highly experienced in the seduction wares. Russian Call Girl in Jodhpur know how to genuinely interact on a mental as well as physical level.

Upon hiring any of our independent Call Girl, you can be certain that professionalism will remain at the core. An experienced Call Girl Jodhpur companion keeps everything discreet. They know you want your meeting to be confidential and will keep their mouths shut tight from start to finish. Every encounter is designed to your taste. Choosing VIP Call Girl in Jodhpur means every time together you will have passion.

Using our Jodhpur Call Girl agency allows you to leave the cares of real-world life behind and allows pleasure its free rein. Whether it's holding deep discussions at the dinner table or behind-closed-doors lovemaking, our Call Girl are ready to fulfill your every desire. We want to be your passageway into a world of excitement, adventure, and bliss. Contact us today.
        <h2>Contact JODHPUR Royal Nights</h2>

        <p>
          For CALL GIRL  information and booking enquiries.
        </p>

        <a href="tel:9887502418" className="gold-btn">
          Call Now
        </a>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>
          ROYAL <span>NIGHTS</span>
        </h2>

        <p>CALL GIRLS | Jodhpur, Rajasthan</p>

        <p>© 2026 Royal Nights. All Rights Reserved.</p>
      </footer>
<a
  href="tel:+919887502418"
  className="call-float"
  aria-label="Call Royal Nights"
>
  📞
</a>
      {/* WHATSAPP */}
      <a
        href="https://wa.me/919887502418"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Contact"
      >
        <svg
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="currentColor"
        >
          <path d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.5 31.5l8-2.1A15.5 15.5 0 1 0 16 .5zm0 28.2c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5a12.8 12.8 0 1 1 10.9 6zm7-9.6c-.4-.2-2.2-1.1-2.5-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.5-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.9-2-1.2-2.7-.3-.7-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.3.4-1.3 1.3-1.3 3.1 0 1.8 1.3 3.5 1.5 3.7.2.3 2.6 4 6.3 5.6.9.4 1.6.7 2.2.8.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5z" />
        </svg>
      </a>
    </main>
  );
}

