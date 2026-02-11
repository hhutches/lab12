import Homepage from "../components/Homepage.jsx";
import Introduction from "../components/Introduction.jsx";
import Section from "../components/Section.jsx";
import Card from "../components/Card.jsx";

export default function HomePage({
  mode,
  cards,
  titleOptions,
  visibleCards,
  filterTitle,
  setFilterTitle,
  searchText,
  setSearchText,
  handleReset,
  selectedId,
  spinningId,
  handleCardClick,
}) {
  return (
    <main className="content">
      <Homepage mode={mode} />
      <Introduction />

      <Section id="cards" title="Cards">
        <div className="controls">
          <label className="control">
            Filter
            <select
              value={filterTitle}
              onChange={(e) => setFilterTitle(e.target.value)}
            >
              {titleOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <label className="control">
            Search
            <input value={searchText} onChange={(e) => setSearchText(e.target.value)} />
          </label>

          <button onClick={handleReset}>Reset</button>
        </div>

        <div className="cardGrid">
          {visibleCards.map((card) => (
            <Card
              key={card.id}
              {...card}
              isSelected={selectedId === card.id}
              isSpinning={spinningId === card.id}
              onClick={() => handleCardClick(card.id)}
              mode={mode}
            />
          ))}
        </div>
      </Section>
    </main>
  );
}