import React, { createContext, useState } from "react";

export const CardContext = createContext();

export const CardProvider = ({ children }) => {
  const [cards, setCards] = useState([
    {
      id: "1",
      name: "AR Jonson",
      number: "4562 1122 4595 7852",
      expiry: "24/2000",
      cvv: "6986",
      type: "mastercard",
    },
  ]);

  const addCard = (card) => {
    setCards((prev) => [...prev, { ...card, id: Date.now().toString() }]);
  };

  return (
    <CardContext.Provider value={{ cards, addCard }}>
      {children}
    </CardContext.Provider>
  );
};
