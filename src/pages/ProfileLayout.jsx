import { Outlet, useNavigate } from "react-router-dom";

export default function ProfileLayout() {
  const navigate = useNavigate();

  return (
    <main className="content">
      <div className="profileLayoutBar">
        <button className="backBtn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>

      {/* Nested route renders here */}
      <Outlet />
    </main>
  );
}