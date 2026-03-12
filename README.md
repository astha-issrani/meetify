# Meetify

Meetify is a full-stack web application that enables users to create and join real-time video meetings directly from their browser. It provides a seamless platform for virtual collaboration with features like authentication, meeting creation, and meeting history tracking.

The application is built using the **MERN stack**, ensuring a scalable backend, responsive frontend, and efficient data management.

---

# 🚀 Features

* **User Authentication** – Secure login and registration system.
* **Create Meetings** – Start a meeting and generate a unique meeting link.
* **Join Meetings** – Users can join meetings using a meeting ID or link.
* **Real-time Communication** – Supports live video interaction between participants.
* **Meeting History** – Track previously joined or hosted meetings.
* **Responsive Interface** – Clean and simple UI for a smooth user experience.

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Context API
* CSS

## Backend

* Node.js
* Express.js

## Database

* MongoDB

## Other Tools

* REST APIs
* WebSockets for real-time communication
* Environment variables for secure configuration

---

# 📂 Project Structure

```
meetify
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── app.js
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── contexts
│   │   ├── pages
│   │   ├── styles
│   │   └── utils
│   ├── public
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation and Setup

## 1. Clone the repository

```
git clone https://github.com/yourusername/meetify.git
cd meetify
```

---

## 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file and add the required variables:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```
npm start
```

---

## 3. Frontend Setup

Open another terminal and run:

```
cd frontend
npm install
npm start
```

The application will run on:

```
http://localhost:3000
```

---

# 📌 Future Improvements

* Screen sharing functionality
* In-meeting chat feature
* Meeting recording support
* UI/UX enhancements
* Performance optimization

---

# 🤝 Contributing

Contributions are welcome. If you would like to improve this project, feel free to fork the repository and submit a pull request.

---

# 📄 License

This project is open-source and available for learning and development purposes.
