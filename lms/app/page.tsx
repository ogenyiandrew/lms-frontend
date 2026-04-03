'use client';

import { useEffect, useState } from 'react';

interface Course {
  id: number;
  title: string;
  description: string;
  videos: string[];
}

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = () => {
    fetch('http://localhost:3000/courses')
      .then(res => res.json())
      .then(data => setCourses(data));
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !file) return;

    const formData = new FormData();
    formData.append('video', file);

    await fetch(`http://localhost:3000/courses/${selectedCourse}/upload-video`, {
      method: 'POST',
      body: formData,
    });

    fetchCourses(); // Refresh courses
    setFile(null);
    setSelectedCourse(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <h1 className="text-3xl font-bold text-center mb-8">LMS Courses</h1>

      {/* Student View: Courses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-white dark:bg-zinc-800 p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{course.title}</h2>
            <p className="text-gray-600 dark:text-gray-400">{course.description}</p>
            <div className="mt-2">
              <h3 className="font-medium">Videos:</h3>
              <ul>
                {course.videos.map((video, idx) => (
                  <li key={idx}>
                    <a href={`http://localhost:3000/uploads/${video}`} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                      {video}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Teacher View: Upload Video */}
      <div className="bg-white dark:bg-zinc-800 p-6 rounded shadow max-w-md mx-auto">
        <h2 className="text-xl font-semibold mb-4">Upload Video (Teacher)</h2>
        <form onSubmit={handleUpload}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Select Course</label>
            <select
              value={selectedCourse || ''}
              onChange={(e) => setSelectedCourse(parseInt(e.target.value))}
              className="w-full p-2 border rounded dark:bg-zinc-700"
              required
            >
              <option value="">Choose a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Video File</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full p-2 border rounded dark:bg-zinc-700"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Upload Video
          </button>
        </form>
      </div>
    </div>
  );
}
