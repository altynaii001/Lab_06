import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
    const linkStyle= ({ isActive }: {isActive: boolean }) => ({
        textDecoration: "none",
        padding: "8px 12px",
        borderRadius: "8px",
        color: isActive ? "white" : "#222",
        background: isActive ? "#4f46e5" : "transparent",
        border: "1px solid #ddd",

    });

    return (
        <div style={{ fontFamily: "Arial, sans-serif" }}>
            <header style={{padding: "12px", borderBottom: "1px solid #ddd"}}>
                <nav style={{display: "flex", gap: "12px"}}>
                    <NavLink to="/" style={linkStyle}>
                    Home
                   </NavLink>
                   <NavLink to="/courses" style={linkStyle}>Courses</NavLink>
                   <NavLink to="/about" style={linkStyle}>About</NavLink>
                </nav>
            </header>
            <main style={{ padding:"16px"}}>
                <Outlet />
            </main>
            <footer style={{ padding: "12px", borderTop: "1px solid #ddd"}}>
                Student Portal 2026
            </footer>
        </div>
    );
}