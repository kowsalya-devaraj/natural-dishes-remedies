function RecipeDetails({ recipe, onBack }) {
  return (
    <section className="details">
      <button className="chip" onClick={onBack}>← Back to recipes</button>
      <h2>{recipe.emoji} {recipe.name}</h2>
      <p>{recipe.description}</p>
      <p className="meta">{recipe.category} · {recipe.time} min · {recipe.difficulty}</p>

      <h3>Ingredients</h3>
      <ul>{recipe.ingredients.map((item) => <li key={item}>{item}</li>)}</ul>

      <h3>Method</h3>
      <ol>{recipe.steps.map((step) => <li key={step}>{step}</li>)}</ol>

      <p className="safety"><strong>Safety:</strong> {recipe.safety}</p>
    </section>
  );
}

export default RecipeDetails;
