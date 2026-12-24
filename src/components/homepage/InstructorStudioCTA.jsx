import { FiArrowRight, FiBookOpen, FiCheckCircle, FiLayers } from "react-icons/fi";

const InstructorStudioCTA = () => {
    return (
        <section className="w-full border-y border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-2xl bg-[#0F172A] px-6 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            {/* Content */}
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#BFDBFE] sm:text-sm">
                For Instructors & Educators
              </p>

              <h2 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Launch structured courses and manage student enrollments
                cleanly
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#CBD5E1] sm:text-base">
                Publish curriculum, track monthly revenue in BDT, review
                enrolled students, and update cohort statuses from one
                focused studio dashboard.
              </p>

              {/* Features */}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2 text-xs text-[#CBD5E1] sm:text-sm">
                  <FiBookOpen className="h-4 w-4 text-[#CBD5E1]" />
                  <span>Course editor</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#CBD5E1] sm:text-sm">
                  <FiLayers className="h-4 w-4 text-[#CBD5E1]" />
                  <span>Enrollment controls</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#CBD5E1] sm:text-sm">
                  <FiCheckCircle className="h-4 w-4 text-[#CBD5E1]" />
                  <span>Revenue analytics</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#CBD5E1] sm:text-sm">
                  <FiCheckCircle className="h-4 w-4 text-[#CBD5E1]" />
                  <span>Admin oversight</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="shrink-0">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:w-auto"
              >
                Open Instructor Studio
                <FiArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    );
};

export default InstructorStudioCTA;