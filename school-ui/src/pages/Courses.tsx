import React, { useState, FormEvent } from 'react';
import { useApiCrud } from '../hooks/useApi';
import { Course } from '../types';

const Courses: React.FC = () => {
  const { data, loading, error, create, update, remove, refetch } = useApiCrud<Course>('courses');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Course>({
    name: '',
    course_code: '',
    description: '',
    credits: 3,
    teacher: 0
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await update(editingId, formData);
      setEditingId(null);
    } else {
      await create(formData);
    }
    setFormData({ name: '', course_code: '', description: '', credits: 3, teacher: 0 });
    refetch();
  };

  const handleEdit = (course: Course) => {
    setEditingId(course.id!);
    setFormData(course);
  };

  const handleDelete = async (id: number) => {
    await remove(id);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Courses</h2>
      <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded">
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value })}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          placeholder="Course Code"
          value={formData.course_code}
          onChange={(e) => setFormData({...formData, course_code: e.target.value })}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value })}
          className="border p-2 mr-2"
        />
        <input
          type="number"
          placeholder="Credits"
          value={formData.credits}
          onChange={(e) => setFormData({...formData, credits: Number(e.target.value) })}
          className="border p-2 mr-2"
        />
        <input
          type="number"
          placeholder="Teacher ID"
          value={formData.teacher}
          onChange={(e) => setFormData({...formData, teacher: Number(e.target.value) })}
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {editingId ? 'Update' : 'Create'} Course
        </button>
        {editingId && (
          <button type="button" onClick={() => {setEditingId(null); setFormData({name:'',course_code:'',description:'',credits:3,teacher:0});}} className="bg-gray-500 text-white p-2 rounded ml-2">
            Cancel
          </button>
        )}
      </form>
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Code</th>
            <th className="border p-2">Credits</th>
            <th className="border p-2">Teacher ID</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((course) => (
            <tr key={course.id}>
              <td className="border p-2">{course.id}</td>
              <td className="border p-2">{course.name}</td>
              <td className="border p-2">{course.course_code}</td>
              <td className="border p-2">{course.credits}</td>
              <td className="border p-2">{course.teacher}</td>
              <td className="border p-2">
                <button onClick={() => handleEdit(course as Course)} className="bg-green-500 text-white p-1 rounded mr-1">Edit</button>
                <button onClick={() => handleDelete(course.id!)} className="bg-red-500 text-white p-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Courses;
