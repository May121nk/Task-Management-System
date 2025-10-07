// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import TaskList from "./pages/TaskList";
// import TaskDetails from "./pages/TaskDetails";
// import EditTask from "./pages/EditTask";

// const PrivateRoute = ({ children }) => {
//   const token = localStorage.getItem("token");
//   return token ? children : <Navigate to="/login" />;
// };

// const App = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       <div className="max-w-5xl mx-auto p-4">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route
//             path="/tasks"
//             element={
//               <PrivateRoute>
//                 <TaskList />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/tasks/:id"
//             element={
//               <PrivateRoute>
//                 <TaskDetails />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/tasks/:id/edit"
//             element={
//               <PrivateRoute>
//                 <EditTask />
//               </PrivateRoute>
//             }
//           />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default App;

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskList from "./pages/TaskList";
import TaskDetails from "./pages/TaskDetails";
import EditTask from "./pages/EditTask";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

const App = () => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <div className="max-w-5xl mx-auto p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/tasks"
          element={
            <PrivateRoute>
              <TaskList />
            </PrivateRoute>
          }
        />
        <Route
          path="/tasks/:id"
          element={
            <PrivateRoute>
              <TaskDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/tasks/:id/edit"
          element={
            <PrivateRoute>
              <EditTask />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>

    {/* Toasts */}
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="colored"
    />
  </div>
);

export default App;
