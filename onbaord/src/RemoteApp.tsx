import { Route, Routes } from "react-router";
import Home from "./features/home/home.view";
export default function RemoteApp() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
