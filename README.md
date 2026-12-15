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

3. **Board image upload (proposed)**
   - `ImageUpload`: choose an image file and upload it, with a loading state while it uploads
   - The board shows the image as its background
   - Remove the image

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
- **Hosting:** to be decided (for example Render, Netlify or Vercel)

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
├── .env                        # VITE_BACKEND_URL (not committed)
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

`BoardCards.jsx` is proposed as an additional component to manage cards state and functionality. Alternatively, `CardList.jsx` can manage this functionality directly.

Test files will be added as components are developed.

### How the frontend talks to the backend

```mermaid
flowchart LR
  subgraph Browser
    App["App.jsx"]
    Cards["BoardCards or CardList"]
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

### User flow: board image upload (feature 3)

```mermaid
flowchart TD
  A["Board is selected"] --> B["User chooses an image in ImageUpload"]
  B --> C["User clicks Upload"]
  C --> D["uploading = true"]
  D --> E["uploadBoardImage sends multipart/form-data"]
  E -->|"Error"| F["ImageUpload shows the error"]
  E -->|"Success"| G["onImageUpload updates the board in state"]
  G --> H["Board shows the background image"]
  H --> I["User clicks Remove image"]
  I --> J["deleteBoardImage, board updates in state"]
```

### Components

Proposed component structure:

```mermaid
flowchart TD
  App["App.jsx<br/>state: boards, selectedBoardId, showBoardForm"]
  App --> NBF["NewBoardForm.jsx"]
  App --> BL["BoardList.jsx"]
  BL --> Board["Board.jsx"]
  App -->|"boardId"| BC["BoardCards.jsx<br/>state: cards"]
  BC --> NCF["NewCardForm.jsx"]
  BC --> CL["CardList.jsx"]
  CL --> Card["Card.jsx"]
  App --> IU["ImageUpload.jsx"]
```

`BoardCards` is optional. If we decide to use fewer components, `CardList` can manage the cards state and functionality and render `NewCardForm` and `Card` directly.

State and props are subject to change.

| Component | State | Props |
|---|---|---|
| `App.jsx` | boards, selectedBoardId, showBoardForm | – |
| `BoardList.jsx` | – | boards, selectedBoardId, onBoardSelect, onBoardDelete |
| `Board.jsx` | – | board, isSelected, onBoardSelect, onBoardDelete |
| `NewBoardForm.jsx` | title, owner, error | createNewBoard |
| `BoardCards.jsx` (optional) | cards | boardId |
| `CardList.jsx` | searchTerm, sortBy | cards, onCardLike, onCardDelete |
| `NewCardForm.jsx` | message, error | onCardCreate |
| `Card.jsx` | – | card, onLike, onDelete |
| `ImageUpload.jsx` | selectedFile, uploading, error | boardId, onImageUpload, onImageDelete |

If `BoardCards` is not used, `CardList` will receive `boardId` and manage the cards state and API interactions.

### API calls this repo makes

| Function | Method and path | Used by |
|---|---|---|
| `getBoards` | GET `/boards` | `App` |
| `createBoard` | POST `/boards` | `App` |
| `deleteBoard` | DELETE `/boards/<board_id>` | `App` |
| `getCards` | GET `/boards/<board_id>/cards` | `BoardCards` or `CardList` |
| `createCard` | POST `/boards/<board_id>/cards` | `BoardCards` or `CardList` |
| `deleteCard` | DELETE `/cards/<card_id>` | `BoardCards` or `CardList` |
| `likeCard` | PUT `/cards/<card_id>/like` | `BoardCards` or `CardList` |
| `uploadBoardImage` | POST `/boards/<board_id>/image` | `ImageUpload` |
| `deleteBoardImage` | DELETE `/boards/<board_id>/image` | `ImageUpload` |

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
- Decide whether to use `BoardCards` as an additional component
- Manage cards state and functionality
- Display the selected board's cards
- Card creation, deletion, and the +1 button
- Card sorting
- Card API calls in `cardApi.js`
- Card form validation and errors
- Component tests

**Image upload frontend (Thais) — proposed**
- Create the `ImageUpload` component and `imageApi.js`
- Show the uploaded image as the board background
- Coordinate image integration with the frontend and backend developers

### Getting started

```bash
npm install
```

Create a `.env` file in the root directory if one does not already exist:

```
VITE_BACKEND_URL=http://localhost:5000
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
- **Cards state is separate from boards state.** Either `BoardCards` or `CardList` will manage the cards state and functionality. This allows us to work independently without having to make unnecessary changes to each other's components and helps minimize potential merge conflicts.
- **App connects the board and card functionality.** When a board is selected, its ID is passed to the cards component through props.
- **All API calls go through `src/api/`.** Components never call Axios directly, so the base URL and shared API configuration are in one place.
- **State updates after the API answers.** We update state with what the backend returns, so the screen matches the database.
- **Forms validate before sending.** The backend checks again, and the form shows the backend's error message if it fails.
- **Sorting and search happen here.** CardList sorts and filters the cards on the frontend.
- **Individual branches and pull requests.** Each developer works on their own branch and submits a pull request for review before merging into main.

The proposed component structure, state, props, and image implementation are open to feedback and revisions.


This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
