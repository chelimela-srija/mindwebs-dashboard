'use client';
import Link from "next/link";

export default function Sidebar() {
  return (
    <div style={{ width: "200px", background: "#f3f3f3", height: "100vh", padding: "1rem" }}>
      <h2>Sidebar</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/projects">Projects</Link></li>
        <li><Link href="/settings">Settings</Link></li>
      </ul>
    </div>
  );
}
