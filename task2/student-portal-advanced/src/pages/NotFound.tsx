import {Link} from "react-router-dom";
export default function NotFound() {
    return (
        <div>
            <h1>404-Page Not Found</h1>
            <p>Sorry,this is page not exist</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
}