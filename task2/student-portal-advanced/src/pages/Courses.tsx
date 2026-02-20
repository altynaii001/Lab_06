import { Link, useSearchParams, useLoaderData } from "react-router-dom";
import type { Course } from "../data";

type LoaderData = {courses: Course[] };
export default function Courses() {
    const { courses } = useLoaderData() as LoaderData;
    const [seacrhParams, setSearchParams] = useSearchParams();

    const sort=(seacrhParams.get("sort") || "asc") as "asc" | "desc";
    const sorted = [...courses].sort((a,b) => {
        const res = a.title.localeCompare(b.title);
        return sort === "asc" ? res : -res;
    });

    function toggleSort() {
        setSearchParams({ sort: sort === "asc" ? "desc" : "asc"});

    }
    return (
        <div>
            <h1>Courses</h1>
            <button onClick={toggleSort}>
                Sort: {sort.toUpperCase()} (click to change)
            </button>
            <ul style={{marginTop: "12px" }}>
                {sorted.map((c) => (
                    <li key={c.id}>
                        <Link to={`/courses/${c.id}`}>{c.title}</Link> - {c.teacher}
                    </li>
                ))}
            </ul>
            <p style={{marginTop:"12px"}}>
                Query example: <code>?sort=asc</code> or <code>?sort=desc</code>
            </p>
        </div>
    );
}