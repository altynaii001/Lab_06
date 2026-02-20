import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <h1>Student Portal</h1>
            <p>Welcome! Choose a page: </p>
            <ul>
                <li>
                    <Link to="/courses">Go to Courses</Link>
                </li>
                <li>
                    <Link to="/about">Go to About</Link>
                </li>
            </ul>
        </div>
    );
}