import './CardList.css'
import PropTypes from 'prop-types';
import Card from './Card';

const CardList = ({ cards, selectedBoardId, handleLikesCount, deleteCard }) => {



  return (

    <section className='card-section'>

      {selectedBoardId && (
        <div className='card-container'>
          <h2 className='card-title'> Cards </h2>

          <div className='card-list'>
            {cards.map((card) => (
              <Card
                key={card.cardId}
                card={card}
                handleLikesCount={handleLikesCount}
                deleteCard={deleteCard}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
CardList.propTypes = {
  cards: PropTypes.array.isRequired,
  selectedBoardId: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number
  ]),
  handleLikesCount: PropTypes.func.isRequired,
  deleteCard: PropTypes.func.isRequired,
};

export default CardList;
