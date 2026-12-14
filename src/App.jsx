
import { useState } from "react";
import MyCloset from "./pages/MyCloset.jsx";
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  Luggage,
  CalendarDays,
  Heart,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Closet", icon: Shirt },
  { name: "AI Stylist", icon: Sparkles },
  { name: "Trip Planner", icon: Luggage },
  { name: "Outfit Diary", icon: CalendarDays },
  { name: "Saved Outfits", icon: Heart },
];

function App() {
  const [active, setActive] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">w.</div>
          <div>
            <h2>wardrobe<span>.</span></h2>
            <p>YOUR PERSONAL STYLE SPACE</p>
          </div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">MENU</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.name}</span>
                {item.name === "AI Stylist" && (
                  <span className="new-tag">AI</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="tip-card">
            <Sparkles size={20} />
            <h4>A little style tip</h4>
            <p>Try styling something you haven't worn in a while!</p>
          </div>

          <button className="nav-item settings">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">G</div>
            <div>
              <h4>My Wardrobe</h4>
              <p>Personal account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)}>
            <Menu size={23} />
          </button>

          <div className="breadcrumb">
            My Space <span>/</span> {active}
          </div>

          <div className="top-actions">
            <button className="search-button">
              <Search size={19} />
            </button>
            <button className="notification-button">
              <Bell size={19} />
              <span></span>
            </button>
            <div className="top-avatar">G</div>
          </div>
        </header>

        {active === "My Closet" ? (
          <MyCloset />
        ) : (
          <div className="dashboard-content">

          {/* WELCOME */}
          <section className="welcome-section">
            <div>
              <p className="eyebrow">MONDAY, YOUR STYLE STARTS HERE ✨</p>
              <h1>Hey there, <span>fashion girl!</span></h1>
              <p className="welcome-description">
                Your wardrobe, your rules. Let's make something
                beautiful out of what you already own.
              </p>
            </div>

            <button className="add-clothes-button">
              <Plus size={18} />
              Add clothes
            </button>
          </section>

          {/* STATISTICS */}
          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total wardrobe</span>
                <div className="stat-icon lavender"><Shirt size={19} /></div>
              </div>
              <h2>0 <small>items</small></h2>
              <p>Start building your digital closet</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Outfits created</span>
                <div className="stat-icon pink"><Sparkles size={19} /></div>
              </div>
              <h2>0 <small>outfits</small></h2>
              <p>Your personal style collection</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Saved favourites</span>
                <div className="stat-icon peach"><Heart size={19} /></div>
              </div>
              <h2>0 <small>saved</small></h2>
              <p>All your favourite combinations</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Forgotten finds</span>
                <div className="stat-icon green"><Clock size={19} /></div>
              </div>
              <h2>-- <small>items</small></h2>
              <p>We'll discover them together</p>
            </div>
          </section>

          {/* AI STYLIST BANNER */}
          <section className="stylist-banner">
            <div className="banner-content">
              <div className="banner-label">
                <Sparkles size={15} /> YOUR AI PERSONAL STYLIST
              </div>

              <h2>Not sure what to wear?</h2>

              <p>
                Let your wardrobe do the talking. Get creative
                outfit combinations using clothes you already own.
              </p>

              <button className="banner-button" onClick={() => setActive("AI Stylist")}>
                Explore outfit ideas <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="banner-decoration">
              <div className="decor-circle circle-one"></div>
              <div className="decor-circle circle-two"></div>
              <Sparkles className="banner-sparkle" size={38} />
              <div className="banner-emoji">👗</div>
            </div>
          </section>

          {/* LOWER GRID */}
          <section className="lower-grid">

            <div className="content-card">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">A LITTLE INSPIRATION</p>
                  <h3>Recently added</h3>
                </div>
                <button className="text-link" onClick={() => setActive("My Closet")}>
                  View closet <ChevronRight size={16} />
                </button>
              </div>

              <div className="empty-state">
                <div className="empty-illustration">🧥</div>
                <h4>Your closet is waiting!</h4>
                <p>
                  Upload your first clothing items and watch
                  your digital wardrobe come to life.
                </p>
                <button className="small-button">
                  <Plus size={16} /> Add your first item
                </button>
              </div>
            </div>

            <div className="content-card insights-card">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">WARDROBE INTELLIGENCE</p>
                  <h3>Style insights</h3>
                </div>
                <TrendingUp size={20} className="insight-icon" />
              </div>

              <div className="insight-placeholder">
                <div className="insight-icon-circle">
                  <Sparkles size={23} />
                </div>
                <h4>Your style story begins here</h4>
                <p>
                  Once you start logging outfits, we'll discover
                  your favourite pieces and clothes you might
                  have forgotten.
                </p>
              </div>
            </div>
          </section>

          {/* TRAVEL SECTION */}
          <section className="travel-card">
            <div className="travel-icon"><Luggage size={24} /></div>
            <div className="travel-text">
              <h3>Got a trip coming up?</h3>
              <p>Let AI help you pack smarter, not heavier.</p>
            </div>
            <button className="travel-button" onClick={() => setActive("Trip Planner")}>
              Plan a trip <ArrowUpRight size={17} />
            </button>
          </section>

          <footer className="footer">
            Made with love for your wardrobe <span>♥</span>
          </footer>

          </div>
        )}
      </main>
    </div>
  );
}

export default App;