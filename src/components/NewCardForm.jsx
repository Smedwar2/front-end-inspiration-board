import './NewCardForm.css';
import PropTypes from 'prop-types';
import { useId, useState } from 'react';

const NewCardForm = ({ onAddCard, onClose }) => {

  const id = useId();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setMessage(event.target.value);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!message.trim()) {
      setError('Message cannot be empty');
      return;
    }

    if (message.trim().length > 40) {
      setError('Message cannot be longer than 40 characters');
      return;
    }

    const newCard = {
      message: message.trim(),
      likesCount: 0
    };

    setIsSubmitting(true);

    try {
      await onAddCard(newCard);
      setMessage('');
      setError('');
    } catch (error) {
      console.log('Failed to create card:', error);
      setError('Failed to create card. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="new-card-form">
      <h2>Create a New Card</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-box">

          <label htmlFor={id}>Message</label>

          <input
            type="text"
            id={id}
            name="message"
            value={message}
            onChange={handleChange}
            maxLength={40}
            className={error ? 'input-error' : ''}
          />

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

        </div>

        <div className="form-buttons">

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding...' : 'Add Card'}
          </button>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>

        </div>
      </form>
    </section>
  );
};

NewCardForm.propTypes = {
  onAddCard: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default NewCardForm;
