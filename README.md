# Event Ease 📅

**Event Ease** is a simple event management website I built using the **MERN Stack**. It lets users create new events and see a list of upcoming ones.

I built this project to practice connecting a **Node.js** backend with a **MongoDB** database.

## 💻 Tech Stack
* **Frontend:** HTML, CSS, JavaScript (Vanilla)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Local)

## ✨ What it does
1.  **Add Events:** You can fill out a form (Title, Date, Time, Venue) to create a new event.
2.  **View Events:** The homepage automatically fetches and lists all the events from the database.
3.  **Search:** Includes a search bar to quickly find specific events.

## 🚀 How to run it locally
Since this project uses a local database, you need to have MongoDB installed on your laptop.

1.  **Clone this repo:**
    ```bash
    git clone [https://github.com/divyagupta14/event-ease.git](https://github.com/divyagupta14/event-ease.git)
    ```

2.  **Install the necessary packages:**
    ```bash
    npm install
    ```

3.  **Make sure MongoDB is running:**
    * Open your terminal and type `mongod` (or start the service from Task Manager).
    * The app looks for the database at `mongodb://localhost:27017/eventdb`.

4.  **Start the server:**
    ```bash
    node server.js
    ```

5.  **Open it in your browser:**
    Go to `http://localhost:3000`

---
**Note:** This is a portfolio project by [divyagupta14](https://github.com/divyagupta14) to demonstrate Full Stack development concepts.