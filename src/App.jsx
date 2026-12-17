import { useState, useEffect, useCallback } from 'react'
import './App.css'

import Header from './components/header';
import CardList from "./components/CardList";
import NewCardForm from './components/NewCardForm';
import { CreateCardAPI, getCardsAPI, getDeleteAPI, updateLikesAPI } from './api/cardApi';

const convertFromAPI = apiCard => {
  const newCard = {
    ...apiCard,
    likesCount: apiCard.likes_count,
    boardId: apiCard.board_id
  };
  delete newCard.likes_count;
  delete newCard.board_id;
  return newCard;
};



function App() {

  const [cards, setCards] = useState([]);
  const [showCardForm, setShowCardForm] = useState(false);
  const [selectedBoard, setSelectedBoard] = useState(null);


  const createCard = (CardData) => {
    if (!selectedBoard) return;

    return CreateCardAPI(CardData, selectedBoard.id)
      .then((newCardData) => {
        const convertedCard = convertFromAPI(newCardData);
        setCards((prevCards) => [
          ...prevCards,
          convertedCard
        ]);

        setShowCardForm(false);
      })
      .catch((error) => {
        console.error("Error creating card:", error);
        throw error;
      });
  };


  const getCards = useCallback(() => {
    if (!selectedBoard) return;

    return getCardsAPI(selectedBoard.id)
      .then((cards) => {
        const convertedCards = cards.map(card => convertFromAPI(card));
        setCards(convertedCards);
      })
      .catch((error) => {
        console.log("error getting cards", error);
      });
  }, [selectedBoard]);

  useEffect(() => {
    getCards();
  }, [getCards]);


  const handleLikesCount = (id, count) => {
    return updateLikesAPI(id, count)
      .then(() => {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.id === id
              ? {
                ...card,
                likesCount: Math.max(0, card.likesCount + count)
              }
              : card
          ));
      })
      .catch(err => {
        console.log('error updating likes', err)
      });
  };


  const deleteCard = (id) => {
    return getDeleteAPI(id)
      .then(() => {
        setCards((prevCards) =>
          prevCards.filter(card => card.id !== id))
      })
      .catch(err => {
        console.log('error deleting card', err);
      });
  };



  return (
    <div className='app'>
      <Header
        onNewCard={() => {
          if (!selectedBoard) {
            alert('Please select a board.');
            return;
          }
          setShowCardForm(true);
        }}
      />

      <main className="main-layout">

        <CardList
          cards={cards}
          selectedBoard={selectedBoard}
          handleLikesCount={handleLikesCount}
          deleteCard={deleteCard}
        />

        {showCardForm && (
          <NewCardForm
            onAddCard={createCard}
            onClose={() => setShowCardForm(false)} />
        )}
      </main>
    </div>
  )

};
export default App
