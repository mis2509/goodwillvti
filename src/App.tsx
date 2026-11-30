import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CourseProgram, COURSES } from './data/instituteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { EligibilityAndEnquirySection } from './components/EligibilityAndEnquirySection';
import { GallerySection } from './components/GallerySection';
import { PlacementAndFacilitiesSection } from './components/PlacementAndFacilitiesSection';
import { FacultySection } from './components/FacultySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    COURSES[0].id
  );

  const scrollToElement = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCourseForEnquiry = (course: CourseProgram) => {
    setSelectedCourseId(course.id);
    scrollToElement('#admission-form');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar onApplyClick={() => scrollToElement('#admission-form')} />

        <main className="flex-1">
          <HeroSection
            onApplyClick={() => scrollToElement('#admission-form')}
            onExploreCoursesClick={() => scrollToElement('#courses')}
          />

          <AboutSection />

          <CoursesSection
            onSelectCourseForEnquiry={handleSelectCourseForEnquiry}
          />

          <EligibilityAndEnquirySection selectedCourseId={selectedCourseId} />

          <GallerySection />

          <PlacementAndFacilitiesSection />

          <FacultySection />

          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
