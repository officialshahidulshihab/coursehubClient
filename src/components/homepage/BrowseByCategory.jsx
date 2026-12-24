import Link from 'next/link';
import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
const disciplines = [
  {
    name: "Web Engineering",
    courses: "2 courses available",
    href: "/courses?category=web-engineering",
  },
  {
    name: "UI/UX Design",
    courses: "2 courses available",
    href: "/courses?category=ui-ux-design",
  },
  {
    name: "Data Analytics",
    courses: "2 courses available",
    href: "/courses?category=data-analytics",
  },
  {
    name: "Cloud & DevOps",
    courses: "1 course available",
    href: "/courses?category=cloud-devops",
  },
  {
    name: "Product Strategy",
    courses: "1 course available",
    href: "/courses?category=product-strategy",
  },
  {
    name: "Cybersecurity",
    courses: "1 course available",
    href: "/courses?category=cybersecurity",
  },
];

const BrowseByCategory = () => {
    return (
        <section className="w-full bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
            Browse by discipline
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">
            Focus on practical tracks tailored for modern software, product,
            and analytics roles.
          </p>
        </div>

        {/* Discipline Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((discipline) => (
            <Link
              key={discipline.name}
              href={discipline.href}
              className="group flex min-h-20 items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 transition-all duration-200 hover:border-[#CBD5E1] hover:bg-white hover:shadow-sm"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  {discipline.name}
                </h3>

                <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                  {discipline.courses}
                </p>
              </div>

              <FiArrowRight className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#2563EB]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
    );
};

export default BrowseByCategory;