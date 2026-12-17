import './CardList.css'
import PropTypes from 'prop-types';
import Card from './Card';

const CardList = ({ cards, selectedBoard, handleLikesCount, deleteCard }) => {

  const SelectedCards = selectedBoard
    ? cards.filter((card) => card.boardId === selectedBoard.id)
    : [];

  return (

    <section className='card-section'>

      {selectedBoard && (
        <div className='card-container'>
          <h2 className='card-title'> Cards </h2>

          <div className='card-list'>
            {SelectedCards.map((card) => (
              <Card
                key={card.id}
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
  selectedBoard: PropTypes.object,
  handleLikesCount: PropTypes.func.isRequired,
  deleteCard: PropTypes.func.isRequired,
};

export default CardList;
