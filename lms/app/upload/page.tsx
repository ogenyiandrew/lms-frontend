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

export default function UploadPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'teacher')) {
      router.push('/login');
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    fetch('http://localhost:3000/courses')
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !file) {
      setMessage('Please select a course and file');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('video', file);

    try {
      const response = await fetch(`http://localhost:3000/courses/${selectedCourse}/upload-video`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setMessage('Video uploaded successfully!');
      setFile(null);
      setSelectedCourse(null);
      // Refresh courses
      const coursesRes = await fetch('http://localhost:3000/courses');
      const newCourses = await coursesRes.json();
      setCourses(newCourses);
    } catch (err) {
      setMessage('Upload failed: ' + (err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!user || user.role !== 'teacher') {
    return null;
  }

  const jssCourses = courses.filter(c => c.level === 'JSS');
  const sssCourses = courses.filter(c => c.level === 'SSS');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Upload Content</h1>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-gray-600 dark:text-gray-400 hover:text-gray-900">
              Dashboard
            </Link>
            <Link href="/courses" className="text-gray-600 dark:text-gray-400 hover:text-gray-900">
              All Courses
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* JSS Upload Form */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-blue-500 text-white px-3 py-1 rounded text-sm">JSS</span>
              Upload JSS Course Video
            </h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select JSS Course</label>
                <select
                  value={selectedCourse || ''}
                  onChange={(e) => setSelectedCourse(parseInt(e.target.value))}
                  className="w-full p-2 border rounded dark:bg-gray-700"
                  required
                >
                  <option value="">Choose a JSS course</option>
                  {jssCourses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Video File</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full p-2 border rounded dark:bg-gray-700"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:bg-gray-400 font-medium"
              >
                {uploading ? 'Uploading...' : 'Upload to JSS'}
              </button>
            </form>
          </div>

          {/* SSS Upload Form */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-green-500 text-white px-3 py-1 rounded text-sm">SSS</span>
              Upload SSS Course Video
            </h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select SSS Course</label>
                <select
                  value={selectedCourse || ''}
                  onChange={(e) => setSelectedCourse(parseInt(e.target.value))}
                  className="w-full p-2 border rounded dark:bg-gray-700"
                  required
                >
                  <option value="">Choose an SSS course</option>
                  {sssCourses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Video File</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full p-2 border rounded dark:bg-gray-700"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 disabled:bg-gray-400 font-medium"
              >
                {uploading ? 'Uploading...' : 'Upload to SSS'}
              </button>
            </form>
          </div>
        </div>

        {message && (
          <div className={`mt-6 p-4 rounded ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
