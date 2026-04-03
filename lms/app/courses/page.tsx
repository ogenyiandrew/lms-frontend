'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/providers';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Course {
  id: number;
  title: string;
  description: string;
  level: 'JSS' | 'SSS';
  videos: string[];
}

export default function CoursesPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'JSS' | 'SSS'>('all');

  useEffect(() => {
    fetch('http://localhost:3000/courses')
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, []);

  const handleEnroll = async (courseId: number) => {
    if (!user) {
      router.push('/login');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/courses/${courseId}/enroll`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });
      const data = await response.json();
      if (data.success) {
        alert('Enrolled successfully!');
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Enrollment failed:', err);
    }
  };

  const filteredCourses = selectedLevel === 'all' 
    ? courses 
    : courses.filter(c => c.level === selectedLevel);

  const jssCourses = courses.filter(c => c.level === 'JSS');
  const sssCourses = courses.filter(c => c.level === 'SSS');

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Secondary School LMS</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Explore Our Courses</p>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-600 dark:text-gray-400">{user.name}</span>
                <Link href="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-gray-600 hover:text-gray-900">
                  Login
                </Link>
                <Link href="/register" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">All Available Courses</h2>

        {/* Junior Secondary School Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 bg-blue-500"></div>
            <h3 className="text-2xl font-bold">Junior Secondary School (JSS) - {jssCourses.length} Courses</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {jssCourses.map((course) => (
              <div key={course.id} className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold bg-blue-500 text-white px-2 py-1 rounded">JSS</span>
                  <h4 className="text-lg font-semibold">{course.title}</h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{course.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">🎥 {course.videos.length} videos</span>
                  <button
                    onClick={() => handleEnroll(course.id)}
                    disabled={user?.enrolledCourses.includes(course.id)}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      user?.enrolledCourses.includes(course.id)
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {user?.enrolledCourses.includes(course.id) ? 'Enrolled' : 'Enroll'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Senior Secondary School Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 bg-green-500"></div>
            <h3 className="text-2xl font-bold">Senior Secondary School (SSS) - {sssCourses.length} Courses</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sssCourses.map((course) => (
              <div key={course.id} className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg hover:shadow-lg transition">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold bg-green-500 text-white px-2 py-1 rounded">SSS</span>
                  <h4 className="text-lg font-semibold">{course.title}</h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{course.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">🎥 {course.videos.length} videos</span>
                  <button
                    onClick={() => handleEnroll(course.id)}
                    disabled={user?.enrolledCourses.includes(course.id)}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      user?.enrolledCourses.includes(course.id)
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {user?.enrolledCourses.includes(course.id) ? 'Enrolled' : 'Enroll'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
