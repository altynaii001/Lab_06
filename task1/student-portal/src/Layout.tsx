import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div>
            <header>
                <nav
                    style={{
                        display: "flex",
                        gap: "16px",
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                    }}
                >
                <NavLink to="/" end>
                    Home
                </NavLink>
                <NavLink to="/courses">Courses</NavLink>
                <NavLink to="/about">About</NavLink>
            </nav>
        </header><main style={{ padding: "16px" }}>
                <Outlet />
            </main><footer style={{ padding: "12px", borderTop: "1px solid #ddd" }}>
                Student Portal 2026
            </footer>
        </div>
    );
}