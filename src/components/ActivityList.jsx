import { useState } from "react";
import ActivityCard from "./ActivityCard";

function ActivityList({ activities, cart, onAdd, onRemove }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Culture", "Nature", "Gastronomy", "Adventure"];

  const filteredActivities =
    selectedCategory === "All"
      ? activities
      : activities.filter((item) => item.category === selectedCategory);

  return (
    <section id="activities" className="section">
      <h2>Things to Do in Palamós</h2>
      <p className="section-subtitle">
        Explore local experiences and add your favorites to your personal trip planner.
      </p>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="activities-grid">
        {filteredActivities.map((activity) => {
          const isAdded = cart.some((item) => item.id === activity.id);
          return (
            <ActivityCard
              key={activity.id}
              activity={activity}
              isAdded={isAdded}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          );
        })}
      </div>
    </section>
  );
}

export default ActivityList;