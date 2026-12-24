import CourseInfo from "@/components/shared/CourseInfo";
import { getCourseDetailsById } from "@/data/fetchdata";
import Image from "next/image";
import { FiAward, FiBookOpen, FiCheckCircle, FiChevronDown, FiClock, FiGlobe, FiUsers } from "react-icons/fi";

const CourseDetailsPage = async ({ params }) => {
  const { id } = await params;
  console.log(id);
  const course = await getCourseDetailsById(id);
  return (
    <div>
      <main className="min-h-screen bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
            {/* Main Content */}
            <div className="min-w-0">
              {/* Header */}
              <section>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <span className="font-medium text-[#2563EB]">
                    {course.category}
                  </span>

                  <span className="text-[#94A3B8]">·</span>

                  <span className="text-[#475569]">{course.level}</span>
                </div>

                <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
                  {course.title}
                </h1>

                <p className="mt-4 max-w-3xl text-base leading-7 text-[#475569]">
                  {course.description}
                </p>

                {/* Course Stats */}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[#F59E0B]">★</span>

                    <span className="text-sm font-semibold text-[#0F172A]">
                      {course.rating}
                    </span>

                    <span className="text-sm text-[#64748B]">
                      ({course.reviews} reviews)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-[#475569]">
                    <FiUsers className="h-4 w-4 text-[#64748B]" />
                    <span>{course.enrolledCount} enrolled</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-[#475569]">
                    <FiClock className="h-4 w-4 text-[#64748B]" />
                    <span>{course.durationHours} hours total</span>
                  </div>
                </div>
              </section>

              {/* Course Image */}
              <div className="relative mt-8 aspect-[1.7/1] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                <Image
                  src={course.thumbnailUrl}
                  alt={course.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
              </div>

              {/* Description */}
              <section className="mt-8 border-t border-[#E2E8F0] pt-8">
                <h2 className="text-xl font-semibold text-[#0F172A]">
                  About this course
                </h2>

                <p className="mt-3 max-w-4xl text-sm leading-7 text-[#475569] sm:text-base">
                  {course.description}
                </p>
              </section>

              {/* Lessons */}
              <section className="mt-10 border-t border-[#E2E8F0] pt-8">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-semibold text-[#0F172A]">
                    Course curriculum
                  </h2>

                  <span className="text-sm text-[#64748B]">
                    {course?.lessons?.length} lessons
                  </span>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                  {course?.lessons?.map((lesson, index) => (
                    <div
                      key={lesson.order}
                      className={
                        index !== course.lessons.length - 1
                          ? "border-b border-[#E2E8F0]"
                          : ""
                      }
                    >
                      <div className="flex items-center justify-between gap-4 px-5 py-5">
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="text-sm font-medium text-[#64748B]">
                            {String(lesson.order).padStart(2, "0")}
                          </span>

                          <h3 className="text-sm font-semibold text-[#0F172A] sm:text-base">
                            {lesson.title}
                          </h3>
                        </div>

                        <FiChevronDown className="h-4 w-4 shrink-0 text-[#64748B]" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Instructor */}
              <section className="mt-10 border-t border-[#E2E8F0] pt-8">
                <h2 className="text-xl font-semibold text-[#0F172A]">
                  Instructor
                </h2>

                <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-lg font-semibold text-[#2563EB]">
                    MS
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#0F172A]">
                      {course.instructor}
                    </h3>

                    <p className="mt-1 text-sm text-[#64748B]">
                      {course.instructorEmail}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
                <p className="text-sm text-[#64748B]">Full course access</p>

                <div className="mt-1 flex items-center gap-3">
                  <span className="text-3xl font-semibold tracking-tight text-[#0F172A]">
                    ৳{course?.price?.toLocaleString()}
                  </span>

                  {course?.originalPrice && (
                    <span className="text-base text-[#64748B] line-through">
                      ৳{course.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-sm text-[#475569]">
                  One-time payment in Bangladeshi Taka
                </p>

                <button
                  type="button"
                  className="mt-5 flex h-12 w-full items-center justify-center rounded-lg bg-[#0F172A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                >
                  Enroll in Course
                </button>

                <div className="my-6 border-t border-[#E2E8F0]" />

                {/* Course Information */}
                <div className="space-y-5">
                  <CourseInfo
                    icon={<FiBookOpen />}
                    label="Lessons"
                    value={`${course?.lessons?.length || 0} lessons`}
                  />

                  <CourseInfo
                    icon={<FiClock />}
                    label="Duration"
                    value={`${course?.durationHours} hours`}
                  />

                  <CourseInfo
                    icon={<FiGlobe />}
                    label="Language"
                    value={course?.language}
                  />

                  <CourseInfo
                    icon={<FiAward />}
                    label="Certificate"
                    value={course?.certificate ? "Included" : "Not included"}
                  />
                </div>

                <div className="my-6 border-t border-[#E2E8F0]" />

                {/* Payment Information */}
                <div className="flex items-start gap-2">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />

                  <p className="text-sm leading-5 text-[#64748B]">
                    Secure checkout · Supports{" "}
                    {course?.paymentMethods?.join(", ")}.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CourseDetailsPage;
