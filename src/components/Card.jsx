import "./Card.css"
import PropTypes from 'prop-types';

const Card = ({ card, handleLikesCount, deleteCard }) => {
  return (
    <div className='card-message'>

      <button
        className='delete-button'
        onClick={() => {
          if (window.confirm('Are you sure you want to delete this card?')) {
            deleteCard(card.cardId)
          }
        }}
      >
        ｘ
      </button>

      <p>{card.message}</p>
      <div className='card-functions'>

        <button className='decrease-button' onClick={() => handleLikesCount(card.cardId, -1)}>👎</button>
        <span> 💕 {card.likesCount}</span>
        <button className='increase-button' onClick={() => handleLikesCount(card.cardId, 1)}>👍</button>

      </div>
    </div >
  )
}

Card.propTypes = {
  card: PropTypes.object.isRequired,
  handleLikesCount: PropTypes.func.isRequired,
  deleteCard: PropTypes.func.isRequired,
};

export default Card;
