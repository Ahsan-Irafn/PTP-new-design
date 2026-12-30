import { notFound } from "next/navigation";
import { allCourses } from "../../../lib/content";
import CourseDetail from "../../../components/CourseDetail";

export function generateStaticParams() {
  return allCourses.map(course => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = allCourses.find(item => item.slug === slug);
  return course ? { title: `${course.code} ${course.title}`, description: course.description } : {};
}

export default async function CoursePage({ params }) {
  const { slug } = await params;
  const course = allCourses.find(item => item.slug === slug);
  if (!course) notFound();
  return <CourseDetail course={course}/>;
}