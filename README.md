# DecodeLabs Task Management Dashboard 🚀

A production-level Task Management Dashboard built for the DecodeLabs Full Stack Development Internship. This project demonstrates backend fundamentals with Node.js/Express and a premium, futuristic frontend experience.


## ✨ Features

- **Ultra-Modern UI:** Glassmorphism, neon accents, and smooth animations.
- **Full CRUD API:** Create, Read, Update, and Delete tasks.
- **Real-time Stats:** Live counters for total, pending, and completed tasks.
- **Advanced Filtering:** Search and filter tasks by status.
- **Interactive UI:** Smooth transitions, toast notifications, and modal dialogs.
- **Responsive Design:** Fully functional on mobile, tablet, and desktop.
- **API Health Monitoring:** Live connection status indicator.
- **Data Persistence:** Tasks stored in a local JSON database.

## 🛠️ Technologies Used

### Frontend
- **HTML5 & CSS3:** Modern layouts with Flexbox/Grid and Glassmorphism.
- **Modern JavaScript:** ES6+ for state management and DOM manipulation.
- **Lucide Icons:** Clean, consistent iconography.
- **Google Fonts:** Inter typeface for premium typography.

### Backend
- **Node.js:** Server-side runtime environment.
- **Express.js:** Robust web framework for the API.
- **CORS:** Cross-Origin Resource Sharing.
- **Body-Parser:** Middleware for parsing request bodies.
- **FileSystem (FS):** JSON-based data persistence.

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (installed with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd internship-Project-2
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

4. **Access the application:**
   Open [http://localhost:5000](http://localhost:5000) in your browser.

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/tasks` | Retrieve all tasks |
| **GET** | `/api/tasks/:id` | Retrieve a single task by ID |
| **POST** | `/api/tasks` | Create a new task |
| **PUT** | `/api/tasks/:id` | Update an existing task |
| **DELETE** | `/api/tasks/:id` | Delete a task |
| **GET** | `/api/health` | Check API health status |

### Sample Request (POST `/api/tasks`)
```json
{
  "title": "Complete Project 2",
  "description": "Build the task dashboard for DecodeLabs",
  "priority": "High",
  "status": "Pending"
}
```

### Sample Response
```json
{
  "success": true,
  "data": {
    "id": 4,
    "title": "Complete Project 2",
    "description": "Build the task dashboard for DecodeLabs",
    "priority": "High",
    "status": "Pending",
    "createdAt": "2026-06-15T15:00:00.000Z"
  }
}
```

## 📈 Learning Outcomes

- Architecting a modular Node.js/Express backend.
- Implementing RESTful API design principles.
- Mastering modern CSS techniques (Glassmorphism, Backdrop-filters).
- Managing application state and DOM updates with Vanilla JavaScript.
- Implementing robust data validation and error handling.
- Designing for a premium User Experience (UX).

---

Developed with ❤️ for the **DecodeLabs Internship Program**.
