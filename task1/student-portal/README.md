# React + TypeScript + Vite
- `/` - Home page with welcome text and links
- `/courses` - Courses list (hardcoded)
- `/about` - About page
- `*` - NotFound (404 page)

Router are configured in `src/main.tsx` using `createBrowserRouter`.
A shared layout is implemented in `src/Layout.tsx` using:
- `<NavLink />` for navigation
- `<Outlet />` to render child routes

```bash
npm install
npm run dev