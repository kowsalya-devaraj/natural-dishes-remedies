import { useEffect, useState } from "react";
import { recipes } from "./data/recipes";
import RecipeCard from "./components/RecipeCard";
import RecipeDetails from "./components/RecipeDetails";
import "./App.css";

const categories = ["All", ...new Set(recipes.map((r) => r.category))];

function loadFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem("favourites"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [favourites, setFavourites] = useState(loadFavourites);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  function toggleFavourite(id) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    );
  }

  function openRecipe(recipe) {
    setSelected(recipe);
    window.scrollTo(0, 0);
  }

  const query = search.trim().toLowerCase();
  const visible = recipes.filter((r) => {
    const text = [r.name, r.description, ...r.ingredients].join(" ").toLowerCase();
    return (
      text.includes(query) &&
      (category === "All" || r.category === category) &&
      (!onlyFavourites || favourites.includes(r.id))
    );
  });

  function showHome(favouritesOnly) {
    setSelected(null);
    setOnlyFavourites(favouritesOnly);
  }

  return (
    <>
      <header className="nav">
        <strong>🌿 Natural Dishes</strong>
        <nav>
          <button className="chip" onClick={() => showHome(false)}>Home</button>
          <button className="chip" onClick={() => showHome(true)}>♥ Favourites ({favourites.length})</button>
        </nav>
      </header>

      <main>
        {selected ? (
          <RecipeDetails recipe={selected} onBack={() => setSelected(null)} />
        ) : (
          <>
            <section className="hero">
              <h1>Get Your Natural Dishes Remedies Here</h1>
              <p>Discover simple, traditional food preparations from your kitchen.</p>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by dish or ingredient…"
                aria-label="Search recipes"
              />
            </section>

            <div className="filters">
              {categories.map((c) => (
                <button key={c} className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>

            <h2>{onlyFavourites ? "Your favourites" : "Recipes"}</h2>
            {visible.length === 0 ? (
              <p>No recipes found. Try another search or category.</p>
            ) : (
              <div className="grid">
                {visible.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    isFavourite={favourites.includes(recipe.id)}
                    onToggle={toggleFavourite}
                    onOpen={openRecipe}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer>
        Food information only, not medical advice. Traditional use does not prove a health effect.
        Please see a doctor for health concerns.
      </footer>
    </>
  );
}

export default App;