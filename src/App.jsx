import { NavLink } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <div className="w-[700px] m-auto mt-5 justify-center flex">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "bg-[#3697D7] text-white px-3 py-2 rounded border mr-5"
              : "hover:text-[#3697D7]  px-3 py-2 rounded border border-[#3697D7]"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/ExitInterview"
          className={({ isActive }) =>
            isActive
              ? "bg-[#3697D7] text-white px-3 py-2 rounded border ml-5"
              : "hover:text-[#3697D7]  px-3 py-2 rounded border border-[#3697D7] " 
          }
        >
          ExitInterview
        </NavLink>
      </div>
    </>
  );
}

export default App;
