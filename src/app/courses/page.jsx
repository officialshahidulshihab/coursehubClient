import CourseCard from '@/components/shared/CourseCard';
import CoursePagination from '@/components/shared/CoursePagination';
import { getAllCourses } from '@/data/fetchdata';
import React from 'react';

const AllCoursesPage =async ({searchParams}) => {
    const {page}= await searchParams;
   
    const data=await getAllCourses(page);
    
    console.log(data);
    
    return (
        <div className='bg-[#F8FAFC] '>
           <section className='container mx-auto py-10'>
             <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            Course catalog
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
            Filter by discipline, compare fees in BDT, and explore detailed
            syllabi before enrolling.
          </p>
        </div>
        <p className='my-5 text-[#475569]'>{data.length} courses found</p>

        <div className='grid grid-cols-3 gap-10 my-10'>
            {
                data.data.map(course=><CourseCard key={course._id} course={course}></CourseCard>)
            }
        </div>
            <CoursePagination data={data}></CoursePagination>  
           </section>
        </div>
    );
};

export default AllCoursesPage;