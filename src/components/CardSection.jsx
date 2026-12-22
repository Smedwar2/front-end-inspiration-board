import { useState, useEffect, useCallback } from 'react';
import Header from './header';
import CardList from "./CardList";
import NewCardForm from './NewCardForm';
import { CreateCardAPI, getCardsAPI, getDeleteAPI, updateLikesAPI } from '../api/cardApi';


const convertFromAPI = apiCard => {
  const newCard = {
    ...apiCard,
    likesCount: apiCard.likes_count,
    boardId: apiCard.board_id,
    cardId: apiCard.card_id
  };
  delete newCard.likes_count;
  delete newCard.board_id;
  delete newCard.card_id;
  return newCard;
};


const CardSection = ({ selectedBoardId }) => {
  const [cards, setCards] = useState([]);
  const [showCardForm, setShowCardForm] = useState(false);


  const createCard = (CardData) => {
    if (!selectedBoardId) return;

    return CreateCardAPI(CardData, selectedBoardId)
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
    if (!selectedBoardId) {
      return Promise.resolve();
    }

    console.log("Fetching cards for:", selectedBoardId);

    return getCardsAPI(selectedBoardId)
      .then((cards) => {
        const convertedCards = cards.map(card => convertFromAPI(card));
        console.log("Converted cards:", convertedCards);

        setCards(convertedCards);
      })
      .catch((error) => {
        console.error("Error getting cards:", error);
      });
  }, [selectedBoardId]);

  useEffect(() => {
    getCards();
  }, [getCards]);



  const handleLikesCount = (id, count) => {
    return updateLikesAPI(id, count)
      .then(() => {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.cardId === id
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
          prevCards.filter(card => card.cardId !== id))
      })
      .catch(err => {
        console.log('error deleting card', err);
      });
  };


  return (
    <div className='header-section'>

      <Header
        onNewCard={() => {
          if (!selectedBoardId) {
            alert('Please select a board.');
            return;
          }
          setShowCardForm(true);
        }}
      />

      <div className="card-layout">

        {selectedBoardId && (
          <CardList
            cards={cards}
            handleLikesCount={handleLikesCount}
            deleteCard={deleteCard}
          />
        )}


        {showCardForm && (
          <NewCardForm
            onAddCard={createCard}
            onClose={() => setShowCardForm(false)} />
        )}
      </div>
    </div>
  )
};
export default CardSection;




