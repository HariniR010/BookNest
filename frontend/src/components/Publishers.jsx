const publishers = [
  {
    name: "Penguin Random House",
    books: "2,500+ Books",
  },
  {
    name: "HarperCollins",
    books: "1,800+ Books",
  },
  {
    name: "Rupa Publications",
    books: "950+ Books",
  },
  {
    name: "Oxford University Press",
    books: "1,200+ Books",
  },
  {
    name: "Bloomsbury",
    books: "700+ Books",
  },
  {
    name: "Hachette",
    books: "1,000+ Books",
  },
];

function Publishers() {
  return (
    <section className="publishers-section">

      <div className="section-heading">
        <p>OUR COLLECTION</p>

        <h2>Top Publishers</h2>

        <span>
          Explore books from leading publishers.
        </span>
      </div>

      <div className="publisher-grid">

        {publishers.map((publisher) => (
          <div
            className="publisher-card"
            key={publisher.name}
          >
            <div className="publisher-logo">
              {publisher.name.charAt(0)}
            </div>

            <div>
              <h3>{publisher.name}</h3>
              <p>{publisher.books}</p>
            </div>

            <span className="publisher-arrow">
              →
            </span>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Publishers;