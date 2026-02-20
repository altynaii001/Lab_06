export type Course = {
    id: number;
    title: string;
    teacher: string;
    credits: number;
    semester: number;
};

export const courses: Course[] = [
    {id:1, title: "Web Development", teacher: "A.Ivanov", credits:5 ,semester: 2},
    {id:2, title: "DataBases", teacher: "S.Kimv", credits:4 ,semester: 2},
    {id:3, title: "UI/UX Basics", teacher: "M.Ali", credits:3 ,semester: 1},
    {id:4, title: "Data Analysis", teacher: "Y.Alisher", credits:5 ,semester: 3},
];

export async function fetchCourses() {
    await new Promise((r) => setTimeout(r, 200));
    return courses;
}
export async function fetchCourseById(id: number) {
    await new Promise((r) => setTimeout(r, 200));
    return courses.find((c) => c.id === id);
}
