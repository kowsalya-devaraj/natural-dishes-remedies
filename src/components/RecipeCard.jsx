function RecipeCard({ recipe, isFavourite, onToggle, onOpen }) {
  return (
    <article className="card">
      <div className="card-art" aria-hidden="true">{recipe.emoji}</div>
      <button
        className="heart"
        onClick={() => onToggle(recipe.id)}
        aria-pressed={isFavourite}
        aria-label={`Favourite ${recipe.name}`}
      >
        {isFavourite ? "♥" : "♡"}
      </button>
      <div className="card-body">
        <span className="tag">{recipe.category}</span>
        <h3>{recipe.name}</h3>
        <p>{recipe.description}</p>
        <p className="meta">⏱ {recipe.time} min · {recipe.difficulty}</p>
        <button className="btn" onClick={() => onOpen(recipe)}>View recipe</button>
      </div>
    </article>
  );
}

export default RecipeCard;
