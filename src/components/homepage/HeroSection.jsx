import { Label, SearchField } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiSearch } from "react-icons/fi";
const HeroSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Hero Content */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
          {/* Left Content */}
          <div className="max-w-[570px]">
            {/* Eyebrow */}
            <p className="mb-3 text-[11px] font-medium tracking-wide text-[#2563EB] sm:text-xs">
              Course Enrollment Platform · BDT Tuition
            </p>

            {/* Heading */}
            <h1 className="max-w-[560px] text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0F172A] sm:text-[46px] lg:text-[48px]">
              Practical courses built for serious software and design careers
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-[520px] text-lg leading-[1.65] text-[#475569] ">
              Discover vetted courses taught by practicing engineers, designers,
              and analysts. Enroll online, pay securely in BDT, and track every
              milestone in one clean dashboard.
            </p>

            {/* Search + CTA */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row items-center">
              {/* Search UI — visual only */}
              <div>
                <SearchField name="search">
                  <SearchField.Group>
                    <SearchField.SearchIcon />
                    <SearchField.Input
                      className="w-[280px]"
                      placeholder="Try React, Tailwind CSS, SQL, or Cloud"
                    />
                    <SearchField.ClearButton />
                  </SearchField.Group>
                </SearchField>
              </div>

              {/* Explore Button — visual only */}
             <Link href={'/courses'}>
                 <button
                type="button"
                className="flex h-[42px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Explore Courses
                <FiArrowRight className="h-4 w-4" />
              </button>
             </Link>
            </div>

            {/* Popular */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
              <span className="text-[#64748B]">Popular:</span>

              <span className="text-[#475569]">Web Engineering</span>

              <span className="text-[#475569]">UI/UX Design</span>

              <span className="text-[#475569]">Data Analytics</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0]">
            <div className="relative aspect-[1.65/1] w-full">
              <Image
                src="https://i.ibb.co/nNK8KSKN/hero-coursehub-studio-1797948761978.jpg"
                alt="Student learning software development"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-9 border-t border-[#E2E8F0] pt-6 sm:mt-10 sm:pt-7">
          <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-6">
            {/* Stat */}
            <div>
              <p className="text-sm font-bold text-[#64748B]">
                Published Courses
              </p>

              <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                9+
              </p>
            </div>

            {/* Stat */}
            <div>
              <p className="text-sm font-bold text-[#64748B]">
                Active Learners
              </p>

              <p className="mt-1 text-2xl font-bold  tracking-[-0.02em] text-[#0F172A]">
                7,294
              </p>
            </div>

            {/* Stat */}
            <div>
              <p className="text-sm font-bold text-[#64748B]">Average Rating</p>

              <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                4.8 / 5.0
              </p>
            </div>

            {/* Stat */}
            <div>
              <p className="text-sm font-bold text-[#64748B]">Tuition Range</p>

              <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                ৳4,800–৳9,800
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
