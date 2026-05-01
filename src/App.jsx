import developers from "./data/developers";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="app-title">👨‍💻 Developer Directory</h1>
      <p className="app-subtitle">Find and follow talented developers</p>

      <div className="cards-grid">
        {developers.map((dev) => (
          <ProfileCard
            key={dev.id}
            name={dev.name}
            role={dev.role}
            location={dev.location}
            experience={dev.experience}
            isAvailable={dev.isAvailable}
            skills={dev.skills}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
