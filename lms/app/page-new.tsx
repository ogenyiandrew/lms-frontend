'use client';

import { useEffect } from 'react';
import { useAuth } from '@/providers';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/dashboard');
    }
  }, [isLoading, user, router]);

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Navigation */}
      <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Secondary School LMS</h1>
          <div className="flex items-center gap-4">
            <Link href="/courses" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
              Browse Courses
            </Link>
            <Link href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50 dark:hover:bg-gray-700">
              Login
            </Link>
            <Link href="/register" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold mb-6 dark:text-white">
          Welcome to Secondary School LMS
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          A comprehensive learning management system designed for Junior and Senior Secondary Schools,
          enabling seamless course delivery, video content management, and student engagement.
        </p>

        <div className="flex gap-4 justify-center mb-16">
          <Link href="/courses" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Explore Courses
          </Link>
          <Link href="/register" className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
            Get Started
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
            <div className="text-3xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">27+ Courses</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Comprehensive courses for both Junior and Senior Secondary School levels
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
            <div className="text-3xl mb-4">🎥</div>
            <h3 className="text-xl font-bold mb-2">Video Content</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Teachers can upload and share educational videos for each course
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
            <div className="text-3xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">Student & Teacher Roles</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Separate dashboards and features for students, teachers, and administrators
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-100 dark:bg-blue-900/20 p-6 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">27</div>
            <p className="text-gray-600 dark:text-gray-400">Total Courses</p>
          </div>
          <div className="bg-green-100 dark:bg-green-900/20 p-6 rounded-lg">
            <div className="text-3xl font-bold text-green-600">11</div>
            <p className="text-gray-600 dark:text-gray-400">JSS Courses</p>
          </div>
          <div className="bg-purple-100 dark:bg-purple-900/20 p-6 rounded-lg">
            <div className="text-3xl font-bold text-purple-600">16</div>
            <p className="text-gray-600 dark:text-gray-400">SSS Courses</p>
          </div>
          <div className="bg-orange-100 dark:bg-orange-900/20 p-6 rounded-lg">
            <div className="text-3xl font-bold text-orange-600">2</div>
            <p className="text-gray-600 dark:text-gray-400">User Roles</p>
          </div>
        </div>
      </div>
    </div>
  );
}
