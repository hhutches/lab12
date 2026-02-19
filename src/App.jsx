import { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import ModeToggle from "./components/ModeToggle.jsx";

import HomePage from "./pages/HomePage.jsx";
import AddProfilePage from "./pages/AddProfilePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import OtherProfilesPage from "./pages/OtherProfilesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import ProfileLayout from "./pages/ProfileLayout.jsx";
import ProfileDetailPage from "./pages/ProfileDetailPage.jsx";

import "./App.css";

import { useMode } from "./context/ModeContext.jsx";
import { useProfiles } from "./context/ProfilesContext.jsx";

export default function App() {
  // ✅ global state via Context
  const { mode, setMode } = useMode();
  const { cards, addCard } = useProfiles();

  // ✅ local UI state (page-specific)
  const [spinningId, setSpinningId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const [filterTitle, setFilterTitle] = useState("All");
  const [searchText, setSearchText] = useState("");

  function handleCardClick(id) {
    setSpinningId(id);
    setTimeout(() => {
      setSpinningId(null);
      setSelectedId(id);
    }, 600);
  }

  function handleReset() {
    setFilterTitle("All");
    setSearchText("");
    setSelectedId(null);
  }

  function handleAddCard(newCard) {
    addCard(newCard);
    setSelectedId(null);
  }

  const titleOptions = useMemo(() => {
    const uniqueTitles = Array.from(new Set(cards.map((c) => c.title)));
    return ["All", ...uniqueTitles.sort()];
  }, [cards]);

  const visibleCards = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    return cards.filter((card) => {
      const matchesFilter = filterTitle === "All" || card.title === filterTitle;

      const matchesSearch =
        !q ||
        card.title.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [cards, filterTitle, searchText]);

  return (
    <div className={`page ${mode === "dark" ? "page--dark" : "page--light"}`}>
      <ModeToggle />
      <Header mode={mode} />

      <Routes>
        {/* Nested dynamic profile details */}
        <Route path="/profiles" element={<ProfileLayout />}>
          <Route path=":id" element={<ProfileDetailPage />} />
        </Route>

        <Route
          path="/"
          element={
            <HomePage
              mode={mode}
              cards={cards}
              titleOptions={titleOptions}
              visibleCards={visibleCards}
              filterTitle={filterTitle}
              setFilterTitle={setFilterTitle}
              searchText={searchText}
              setSearchText={setSearchText}
              handleReset={handleReset}
              selectedId={selectedId}
              spinningId={spinningId}
              handleCardClick={handleCardClick}
            />
          }
        />

        <Route path="/add" element={<AddProfilePage onAddCard={handleAddCard} />} />
        <Route path="/other" element={<OtherProfilesPage mode={mode} />} />
        <Route path="/about" element={<AboutPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}