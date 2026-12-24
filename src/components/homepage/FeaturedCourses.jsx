import { getFeaturedCourses } from '@/data/fetchdata';
import Link from 'next/link';
import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import CourseCard from '../shared/CourseCard';

const FeaturedCourses =async () => {
    const data=await getFeaturedCourses();
    return (
        <section className="w-full bg-[#F8FAFC]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-14 sm:px-6 lg:px-8">
        {/* Heading */}
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
            Featured courses
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#475569] sm:text-base">
            Curated programs with hands-on projects, clear syllabus modules,
            and direct instructor feedback.
          </p>
        </div>

        {/* View All */}
        <Link
          href="/courses"
          className="hidden shrink-0 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] sm:flex"
        >
          View all courses
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className='grid grid-cols-3 gap-10 container mx-auto py-10'>
        {
            data.map(course=><CourseCard key={course._id} course={course}></CourseCard>)
        }
      </div>
    </section>
    );
};

export default FeaturedCourses;