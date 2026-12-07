function ActivityCard({ activity, isAdded, onAdd, onRemove }) {
  return (
    <article className="activity-card">
      <div className="activity-header">
        <span className="category-badge">{activity.category}</span>
        <span className="duration">{activity.duration}</span>
      </div>

      <h3>{activity.title}</h3>
      <p className="activity-desc">{activity.description}</p>

      <div className="activity-footer">
        <span className="price">
          {activity.price === 0 ? "Free" : `${activity.price} €`}
        </span>

        {isAdded ? (
          <button
            className="btn btn-remove"
            onClick={() => onRemove(activity.id)}
          >
            Remove
          </button>
        ) : (
          <button
            className="btn btn-add"
            onClick={() => onAdd(activity)}
          >
            Add to Trip
          </button>
        )}
      </div>
    </article>
  );
}

export default ActivityCard;