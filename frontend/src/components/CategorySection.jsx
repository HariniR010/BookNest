const categories = [
  {
    name: "Fiction",
    icon: "📖",
    description: "Stories that take you somewhere new",
  },
  {
    name: "Non-Fiction",
    icon: "🧠",
    description: "Learn from real stories and ideas",
  },
  {
    name: "Children",
    icon: "🧸",
    description: "Books for young readers",
  },
  {
    name: "Academic",
    icon: "🎓",
    description: "Study and educational books",
  },
  {
    name: "Mystery & Thriller",
    icon: "🔍",
    description: "Uncover secrets and mysteries",
  },
  {
    name: "Romance",
    icon: "❤️",
    description: "Stories of love and relationships",
  },
  {
    name: "Technology",
    icon: "💻",
    description: "Programming, AI and technology",
  },
  {
    name: "Self Help",
    icon: "🌱",
    description: "Grow, learn and improve yourself",
  },
];

function CategorySection() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <p>EXPLORE</p>
        <h2>Browse by Category</h2>
        <span>Find books based on what you love to read.</span>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.description}</p>

            <button>Explore →</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;