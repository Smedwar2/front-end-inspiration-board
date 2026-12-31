import { useState } from 'react';
import './CardList.css'
import PropTypes from 'prop-types';
import Card from './Card';

const sortCards = (SelectedCards, sortValue) => {
  if (sortValue === 'id') {
    return [...SelectedCards].sort((a, b) => a.cardId - b.cardId);

  } else if (sortValue === 'alphabetical') {
    return [...SelectedCards].sort((a, b) =>
      a.message.localeCompare(b.message)
    );

  } else if (sortValue === 'likes') {
    return [...SelectedCards].sort((a, b) =>
      b.likesCount - a.likesCount
    );
  }

  return SelectedCards;
};

const CardList = ({ cards, selectedBoardTitle, handleLikesCount, deleteCard }) => {

  const [sortOption, setSortOption] = useState('none');
  const SortedCards = sortCards(cards, sortOption);

  return (

    <section className='card-section'>

      <div className='card-container'>
        <h2 className='card-title'>{selectedBoardTitle}</h2>

        {cards.length > 0 && (
          <>

            <div className='sort-option'>
              <label htmlFor='sort-select' className='sort-control'> Sort By </label>

              <select
                id="sort-select"
                className='sort-select'
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value='none'>None</option>
                <option value='likes'>Most Liked</option>
                <option value='alphabetical'>Alphabetical</option>
                <option value='id'>Id</option>
              </select>
            </div>
          </>
        )}

        <div className='card-list'>
          {SortedCards.map((card) => (
            <Card
              key={card.cardId}
              card={card}
              handleLikesCount={handleLikesCount}
              deleteCard={deleteCard}
            />
          ))}
        </div>
      </div>

    </section>
  )
}
CardList.propTypes = {
  cards: PropTypes.array.isRequired,
  selectedBoardTitle: PropTypes.string,
  handleLikesCount: PropTypes.func.isRequired,
  deleteCard: PropTypes.func.isRequired,
};

export default CardList;