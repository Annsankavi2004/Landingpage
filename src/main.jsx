import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Inputform1 from "./Inputform1";
import Map from "./Map";
import App from "./App";
import LoginPage from "./PageLogin";

import Login from "./basic/login";
createRoot(document.getElementById("root")).render(
  <StrictMode>

 <App/>  
 
  </StrictMode>
);
 []