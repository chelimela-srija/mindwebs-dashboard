import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <main style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ padding: "2rem" }}>
        <h1>Welcome to the Dashboard</h1>
        <p>This is your home page.</p>
      </div>
    </main>
  );
}


