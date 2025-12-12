# MapTalesIndia 🗺️📍

MapTalesIndia is an interactive, location-based storytelling platform that allows users to pin their memories to a map. Share your stories, upload photos, and explore the collective memories of others across India (and the world!).

## 🌟 Features

*   **Interactive Map:** Explore stories visually on a full-screen map using Leaflet.
*   **Pin Your Memory:** Click anywhere on the map to drop a pin and start writing.
*   **Rich Storytelling:** Add a title, a detailed story, and upload a photo to bring your memory to life.
*   **Geospatial Search:** As you move the map, stories in your view are automatically fetched.
*   **Authentication:** Secure login via Google (Firebase Auth).
*   **Responsive Design:** Works seamlessly on desktop and mobile devices.

## 🛠️ Tech Stack

**Frontend:**
*   **React (Vite):** Fast, modern UI development.
*   **Tailwind CSS:** Utility-first styling for a clean, responsive look.
*   **React-Leaflet:** React components for Leaflet maps.
*   **Firebase Auth:** Secure user authentication.

**Backend:**
*   **Vercel Serverless Functions:** Scalable API endpoints (`/api`).
*   **Node.js:** Runtime for backend logic.
*   **MongoDB Atlas:** Cloud database with geospatial indexing support.
*   **Cloudinary:** Optimized image storage and delivery.

## 🚀 Getting Started

### Prerequisites

*   Node.js (v18 or higher)
*   npm
*   A Firebase project
*   A MongoDB Atlas cluster
*   A Cloudinary account

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/priyansshraj/MapTalesIndia.git
    cd MapTalesIndia
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root directory and add the following keys (see `.env.example`):

    ```env
    # Firebase Client
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id

    # Cloudinary Client
    VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name

    # Backend (Serverless)
    MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true&w=majority
    FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...} 
    ```

4.  **Run the Development Server:**
    Use the Vercel CLI to run both frontend and backend locally:
    ```bash
    npx vercel dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
/api            # Serverless backend functions
  /stories      # API endpoints for stories (get, post)
  db.js         # Database connection helper
/src            # Frontend React application
  /components   # Reusable UI components (Map, TopBar, etc.)
  /pages        # Page views (MapPage, CreatePost, etc.)
  /hooks        # Custom React hooks (useAuth)
  api.js        # API client wrapper
  firebase.js   # Firebase configuration
```

## 🌍 Deployment

This project is optimized for deployment on **Vercel**.

1.  Push your code to GitHub.
2.  Import the project into Vercel.
3.  Add your environment variables in the Vercel dashboard.
4.  Deploy!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
