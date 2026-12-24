export const getFeaturedCourses=async()=>{
    const res=await fetch(`${process.env.SERVER_LINK}/featuredcourses`)
    const data=await res.json();
    return data;
}


export const getAllCourses=async(page=1)=>{
    const res=await fetch(`${process.env.SERVER_LINK}/courses?page=${page}`)
    const data=await res.json();
    return data;
}


export const getCourseDetailsById=async(id)=>{
    const res=await fetch(`${process.env.SERVER_LINK}/courses/${id}`);
     const data=await res.json();
    return data;
}

