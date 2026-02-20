import {Link, useLoaderData, useParams } from "react-router-dom";
import type { Course } from "../data";

type LoaderData= { course: Course };
export default function CourseDetail() {
    const params = useParams();
    const {course} = useLoaderData() as LoaderData;

    return (
        <div>
            <h1>Course Detail</h1>
            <p>
                URL param id: <b>{params.id}</b>
            </p>

            <div style={{border:"1px solid #ddd",padding:"12px",borderRadius: "8px"}}>
                <h2>{course.title}</h2>
                <p>Teacher: {course.teacher}</p>
                <p>Credits: {course.credits}</p>
                <p>Seemester: {course.semester}</p>
            </div>

            <p style={{ marginTop: "12px"}}>
                <Link to="/courses">Back to courses</Link>
            </p>
        </div>
    );
}


