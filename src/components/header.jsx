import './header.css';
import PropTypes from 'prop-types';

const Header = ({ onNewCard }) => {
  return (
    <header className="header-layout">
      <h1>Inspiration Board</h1>

      <nav className="header-menu">
        <button
          className="card-button"
          onClick={onNewCard}
        >
          + New Card
        </button>
      </nav>
    </header>
  );
};

Header.propTypes = {
  onNewCard: PropTypes.func.isRequired,
};

export default Header;