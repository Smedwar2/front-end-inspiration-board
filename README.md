# Inspiration Board (Front-End)

[![React CI](https://github.com/Smedwar2/front-end-inspiration-board/actions/workflows/react-ci.yml/badge.svg)](https://github.com/Smedwar2/front-end-inspiration-board/actions/workflows/react-ci.yml)


This is the React frontend for Inspiration Board. The Flask API lives in the backend repo: `inspiration-board-backend`.

# MVP Feature Set

### Wireframe

<img width="1280" height="700" alt="wireframe" src="https://github.com/user-attachments/assets/c1620d7d-0141-4620-bd7e-76b84d690292" />

1. **Boards**
   - Load and show all boards when the page opens
   - `NewBoardForm`: title and owner are both required, and the form shows an error if one is missing
   - A button hides and shows the new board form
   - Click a board to select it and load its cards
   - Delete a board (additional feature)

2. **Cards**
   - Show the selected board's cards
   - `NewCardForm`: the message is required and has a maximum length, and the form shows an error if it is empty or too long
   - +1 button adds a like and updates the count on screen
   - X button deletes the card

3.  **Card image upload**
   - `ImageUpload`: choose an image file and upload it using object storage, with a loading state while it uploads
   - Display the uploaded image on its associated card
   - Remove the image (if implemented)

### Additional Features

1. **Sort cards:** a dropdown to sort by ID, alphabetically, or by number of +1s.
2. **Search cards (optional):** filter the selected board's cards by a search term.
3. **Automated tests on every pull request** with GitHub Actions.

## Draft Technology Choices

- **Framework:** React (JavaScript, JSX), built with Vite
- **API calls:** Axios, with the backend URL in an environment variable
- **Styling:** plain CSS, one file per component
- **Tests:** Vitest and React Testing Library (not set up yet)
- **CI:** GitHub Actions
- **Hosting:** AWS Amplify proposed for frontend deployment
- **Object storage:** AWS S3 proposed for image uploads

### Project directory

```
front-end-inspiration-board/
├── .github/
│   └── workflows/
│       └── react-ci.yml
├── public/
├── src/
│   ├── assets/
│   ├── api/
│   │   ├── client.js
│   │   ├── boardApi.js
│   │   ├── cardApi.js
│   │   └── imageApi.js
│   ├── components/
│   │   ├── BoardList.jsx
│   │   ├── BoardList.css
│   │   ├── Board.jsx
│   │   ├── Board.css
│   │   ├── NewBoardForm.jsx
│   │   ├── NewBoardForm.css
│   │   ├── CardList.jsx
│   │   ├── CardList.css
│   │   ├── Card.jsx
│   │   ├── Card.css
│   │   ├── NewCardForm.jsx
│   │   ├── NewCardForm.css
│   │   ├── ImageUpload.jsx
│   │   └── ImageUpload.css
│   ├── tests/
│   │   └── .gitkeep
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── .env                        # VITE_APP_BACKEND_URL (not committed)
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

`CardList.jsx` will manage cards state and functionality directly.

Test files will be added as components are developed.

### How the frontend talks to the backend

```mermaid
flowchart LR
  subgraph Browser
    App["App.jsx"]
    Cards["CardList.jsx"]
    API["src/api/<br/>Axios calls"]
    App -->|"selectedBoardId"| Cards
    App --> API
    Cards --> API
  end
  BE["Flask API<br/>inspiration-board-backend"]
  API -->|"REST calls"| BE
  BE -->|"JSON"| API
  API --> App
  API --> Cards
```

### User flow: boards (feature 1)

```mermaid
flowchart TD
  A["Page loads"] --> B["App calls getBoards"]
  B --> C["BoardList shows all boards"]
  C --> D{"Create a new board?"}
  D -->|"Yes"| E["Show NewBoardForm"]
  E --> F["Enter title and owner"]
  F --> G{"Both fields filled in?"}
  G -->|"No"| H["Form shows an error"]
  H --> F
  G -->|"Yes"| I["createBoard, then add it to state"]
  I --> C
  D -->|"No"| J["User clicks a board"]
  J --> K["App updates selectedBoardId"]
  K --> N["Selected board ID is passed to the cards component"]
  C --> L["User deletes a board"]
  L --> M["deleteBoard, then remove it from state"]
  M --> O["Clear selection if the selected board was deleted"]
  O --> C
```
**Current progress:** Board rendering and selection have been implemented using mock data. `App` passes the boards array and `handleBoardSelect` callback to `BoardList`. Each `Board` calls the callback with its board ID when selected, and `App` updates `selectedBoardId`. Backend integration is pending.

### User flow: cards (feature 2)

```mermaid
flowchart TD
  A["Board is selected"] --> AA["Cards component receives boardId"]
  AA --> AB["getCards retrieves the selected board's cards"]
  AB --> B["CardList shows the cards"]
  B --> C["User types a message"]
  C --> D{"Message valid?"}
  D -->|"No"| E["NewCardForm shows an error"]
  E --> C
  D -->|"Yes"| F["createCard, then add it to state"]
  F --> B
  B --> G["User clicks +1"]
  G --> H["likeCard, then update that card in state"]
  H --> B
  B --> I["User clicks X"]
  I --> J["deleteCard, then remove it from state"]
  J --> B
```

### User flow: card image upload (feature 3)

Proposed image upload flow:

```mermaid
flowchart TD
  A["User chooses an image for a card"] --> B["User clicks Upload"]
  B --> C["uploading = true"]
  C --> D["Image is uploaded using object storage"]
  D -->|"Error"| E["ImageUpload shows the error"]
  D -->|"Success"| F["Card data is updated"]
  F --> G["Card displays the uploaded image"]
```

### Components

Planned component structure:

```mermaid
flowchart TD
  App["App.jsx<br/>state: boards, selectedBoardId, showBoardForm"]
  App --> NBF["NewBoardForm.jsx"]
  App -->|"boards, onBoardSelect"| BL["BoardList.jsx"]
  BL -->|"board, onBoardSelect"| Board["Board.jsx"]
  App -->|"Selected board ID"| CL["CardList.jsx<br/>state: cards"]
  CL --> NCF["NewCardForm.jsx"]
  CL --> Card["Card.jsx"]
  Card --> IU["ImageUpload.jsx"]
```

The table below reflects the planned state and props, including features still in development.

| Component | State | Props |
|---|---|---|
| `App.jsx` | boards, selectedBoardId, showBoardForm | – |
| `BoardList.jsx` | – | boards, selectedBoardId, onBoardSelect, onBoardDelete |
| `Board.jsx` | – | board, isSelected, onBoardSelect, onBoardDelete |
| `NewBoardForm.jsx` | title, owner, error | createNewBoard |
| `CardList.jsx` | cards, searchTerm (optional), sortBy | Selected board ID |
| `NewCardForm.jsx` | message, error | onCardCreate |
| `Card.jsx` | – | card, onLike, onDelete |
| `ImageUpload.jsx` | selectedFile, uploading, error | TBD |

State and props are subject to change as development continues.


### API calls this repo makes

| Function | Method and path | Used by |
|---|---|---|
| `getBoards` | GET `/boards` | `App` |
| `createBoard` | POST `/boards` | `App` |
| `deleteBoard` | DELETE `/boards/<board_id>` | `App` |
| `getCards` | GET `/boards/<board_id>/cards` | `CardList` |
| `createCard` | POST `/boards/<board_id>/cards` | `CardList` |
| `deleteCard` | DELETE `/cards/<card_id>` | `CardList` |
| `likeCard` | PUT `/cards/<card_id>/like` | `CardList` |

Card image upload API endpoints are pending confirmation.

Full request and response shapes are in the backend README.

### Team tasks

**Shared frontend responsibilities**
- Initial project setup
- Coordinate state and props in `App.jsx`
- Integrate board and card functionality
- Coordinate overall styling and deployment

**Board frontend (Shameka)**
- Create `BoardList`, `Board`, and `NewBoardForm`
- Manage boards state and board functionality in `App.jsx`
- Display all boards, select a board, delete a board
- Hide and show the board form
- Board API calls in `boardApi.js`
- Board form validation and errors
- Component tests

**Card frontend (Porselvi)**
- Create `CardList`, `NewCardForm`, and `Card`
- Manage cards state and functionality
- Display the selected board's cards
- Card creation, deletion, and the +1 button
- Card sorting
- Card API calls in `cardApi.js`
- Card form validation and errors
- Component tests

**Image upload frontend (Thais)**
- Create the `ImageUpload` component and `imageApi.js`
- Display the uploaded image on its associated card
- Coordinate image integration with the frontend and backend developers

### Getting started

```bash
npm install
```

Create a `.env` file in the root directory if one does not already exist:

```
VITE_APP_BACKEND_URL=http://localhost:5000
```

```bash
npm run dev      # start the app
```

Once frontend testing is configured:

```bash
npm test         # run the tests
```

### Design decisions

- **Boards live in `App`.** `App` manages the boards state and selected board ID and passes handlers down as props.
- **BoardList displays the boards.** This keeps `App.jsx` a little cleaner and maintains consistency with `CardList`.
- **Board selection uses callback functions.** `App` passes `handleBoardSelect` through `BoardList` to each `Board`. When a board is clicked, its ID is passed back to `App` to update `selectedBoardId`.
- **Cards state is separate from boards state.** `CardList` will manage the cards state and functionality. This allows us to work independently without having to make unnecessary changes to each other's components and helps minimize potential merge conflicts.
- **App connects the board and card functionality.** When a board is selected, its ID is passed to the cards component through props.
- **All API calls go through `src/api/`.** Components never call Axios directly, so the base URL and shared API configuration are in one place.
- **State updates after the API answers.** We update state with what the backend returns, so the screen matches the database.
- **Forms validate before sending.** The backend checks again, and the form shows the backend's error message if it fails.
- **Sorting and search happen here.** CardList sorts and filters the cards on the frontend.
- **Individual branches and pull requests.** Each developer works on their own branch and submits a pull request for review before merging into main.

The proposed component structure, state, props, and image implementation are open to feedback and revisions.


