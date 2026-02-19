import { createContext, useContext, useMemo, useState } from "react";

import henryPhoto from "../assets/henry.jpeg";
import dogsPhoto from "../assets/dogs.jpeg";

const ProfilesContext = createContext(null);

export function ProfilesProvider({ children }) {
  const [cards, setCards] = useState([
    {
      id: "henry",
      title: "Me",
      description: "A photo of me for my Lab 3 About Me site.",
      image: henryPhoto,
    },
    {
      id: "dogs",
      title: "My Dogs",
      description: "A photo of my dogs.",
      image: dogsPhoto,
    },
  ]);

  function addCard(newCard) {
    setCards((prev) => [newCard, ...prev]);
  }

  const value = useMemo(() => ({ cards, addCard }), [cards]);

  return <ProfilesContext.Provider value={value}>{children}</ProfilesContext.Provider>;
}

export function useProfiles() {
  const ctx = useContext(ProfilesContext);
  if (!ctx) throw new Error("useProfiles must be used inside ProfilesProvider");
  return ctx;
}