import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FiClock, FiStar } from 'react-icons/fi';

const CourseCard = ({course}) => {
    return (
        <Link href={`/courses/${course._id}`}>
            <article className="w-full max-w-sm overflow-hidden rounded-xl border border-[#E2E8F0] bg-white cursor-pointer">
      {/* Thumbnail */}
      <div className="aspect-[1.6/1] w-full overflow-hidden bg-[#F8FAFC]">
        <Image
          src={course.thumbnailUrl}
          alt={course.title}
          width={1200}
          height={1200}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Meta */}
        <div className="flex items-center gap-2 text-xs">
          <span className="font-medium text-[#2563EB]">
            {course.category}
          </span>

          <span className="text-[#CBD5E1]">•</span>

          <span className="text-[#475569]">
            {course.level}
          </span>

          <span className="text-[#CBD5E1]">•</span>

          <span className="flex items-center gap-1 text-[#475569]">
            <FiClock className="h-3.5 w-3.5" />
            {course.durationHours}h
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 h-9 text-lg font-semibold leading-snug tracking-tight text-[#0F172A]">
          {course.title}
        </h3>

        {/* Description */}
        <p className="mt-5 line-clamp-2 text-sm leading-6 text-[#475569]">
          {course.description}
        </p>

        {/* Instructor */}
        <div className="mt-4 border-b border-[#E2E8F0] pb-3 ">
          <p className="text-xs text-[#64748B] ">
            By{" "}
            <span className="font-medium text-[#475569]">
              {course.instructor}
            </span>
          </p>
        </div>

        {/* Bottom */}
        <div className="mt-4 flex items-center justify-between">
          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <FiStar className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />

            <span className="text-sm font-semibold text-[#0F172A]">
              {course.rating}
            </span>

            <span className="text-xs text-[#64748B]">
              ({course.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-bold text-[#0F172A]">
              ৳{course.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </article>
        </Link>
    );
};

export default CourseCard;