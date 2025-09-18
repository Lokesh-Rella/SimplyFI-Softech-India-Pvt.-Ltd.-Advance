👤 User Cards App (React + Ant Design)

A simple React app that fetches user data, displays them in styled cards with avatars, and provides Like, Edit, and Delete functionalities.

🚀 Features

📡 Fetches users from JSONPlaceholder API

🎨 Beautiful UI with Ant Design components

😀 Avatar generated using Dicebear Avatars

❤️ Like button (toggle with red color on click)

✏️ Edit user details in a modal (name, email, phone)

🗑️ Delete user card instantly

⚡ Responsive layout using Ant Design Row + Col

📂 Project Structure
.
├── src
│   ├── App.jsx        # Main app with state & modal
│   ├── UserCard.jsx   # Card component with Like, Edit, Delete
│   └── index.js       # Entry point
├── package.json
└── README.md

🛠️ Installation & Setup

Clone this repo:

git clone https://github.com/your-username/user-cards-app.git
cd user-cards-app


Install dependencies:

npm install


Start the development server:

npm start


Open in browser:

http://localhost:3000

🖥️ Tech Stack

React.js

Ant Design (UI library)

Axios (API requests)

Dicebear Avatars (avatars)

📸 Preview

User cards with avatars

Buttons: Like ❤️, Edit ✏️, Delete 🗑️

Modal form for editing user details

🔮 Future Enhancements

Add persistent like status (per user)

Add search & filter for users

Add pagination / infinite scroll

Save edits/deletions to backend API
