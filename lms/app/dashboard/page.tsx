'use client';

import { useEffect, useState } from 'react';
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

export default function DashboardPage() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    fetch('http://localhost:3000/courses')
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (user) {
      const enrolled = courses.filter(c => user.enrolledCourses.includes(c.id));
      setEnrolledCourses(enrolled);
    }
  }, [user, courses]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Secondary School LMS</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Welcome, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 rounded-full text-sm font-medium">
              {user.role.toUpperCase()}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Student Dashboard */}
        {user.role === 'student' && (
          <div>
            <div className="mb-12">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">My Enrolled Courses</h2>
                <Link href="/courses" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Browse Courses
                </Link>
              </div>

              {enrolledCourses.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg text-center">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">You haven't enrolled in any courses yet</p>
                  <Link href="/courses" className="text-blue-600 hover:underline font-medium">
                    Browse all courses →
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {enrolledCourses.map((course) => (
                    <Link href={`/courses/${course.id}`} key={course.id}>
                      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg hover:shadow-lg transition cursor-pointer">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${course.level === 'JSS' ? 'bg-blue-500' : 'bg-green-500'} text-white`}>
                            {course.level}
                          </span>
                          <h3 className="text-lg font-semibold">{course.title}</h3>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{course.description}</p>
                        <div className="text-sm text-gray-500">
                          🎥 {course.videos.length} videos
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Teacher Dashboard */}
        {user.role === 'teacher' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">Teacher Dashboard</h2>
              <Link href="/courses" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                View All Courses
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="text-3xl font-bold text-blue-600">{courses.length}</div>
                <p className="text-gray-600 dark:text-gray-400">Total Courses</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="text-3xl font-bold text-green-600">{courses.reduce((sum, c) => sum + c.videos.length, 0)}</div>
                <p className="text-gray-600 dark:text-gray-400">Uploaded Videos</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="text-3xl font-bold text-purple-600">0</div>
                <p className="text-gray-600 dark:text-gray-400">My Assignments</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4">Upload Course Content</h3>
            <Link href="/upload" className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium inline-block">
              Upload Videos & Content
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
