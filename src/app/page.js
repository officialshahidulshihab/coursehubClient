import BrowseByCategory from "@/components/homepage/BrowseByCategory";
import EnrollmentOperations from "@/components/homepage/EnrollmentOperations";
import FeaturedCourses from "@/components/homepage/FeaturedCourses";
import HeroSection from "@/components/homepage/HeroSection";
import InstructorStudioCTA from "@/components/homepage/InstructorStudioCTA";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <FeaturedCourses></FeaturedCourses>
      <BrowseByCategory></BrowseByCategory>
      <EnrollmentOperations></EnrollmentOperations>
      <InstructorStudioCTA></InstructorStudioCTA>
    </div>
  );
}
