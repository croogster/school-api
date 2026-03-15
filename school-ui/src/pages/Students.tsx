import React, { useState, FormEvent } from 'react';
import { useApiCrud } from '../hooks/useApi';
import { Student } from '../types';

const Students: React.FC = () => {
  const { data, loading, error, create, update, remove, refetch } = useApiCrud<Student>('students');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Student>({
    first_name: '',
    last_name: '',
    email: '',
    enrollment_date: '',
    courses: []
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await update(editingId, formData);
      setEditingId(null);
    } else {
      await create(formData);
    }
    setFormData({ first_name: '', last_name: '', email: '', enrollment_date: '', courses: [] });
    refetch();
  };

  const handleEdit = (student: Student) => {
    setEditingId(student.id!);
    setFormData(student);
  };

  const handleDelete = async (id: number) => {
    await remove(id);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Students</h2>
      <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded">
        <input
          type="text"
          placeholder="First Name"
          value={formData.first_name}
          onChange={(e) => setFormData({...formData, first_name: e.target.value })}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={formData.last_name}
          onChange={(e) => setFormData({...formData, last_name: e.target.value })}
          className="border p-2 mr-2"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value })}
          className="border p-2 mr-2"
          required
        />
        <input
          type="date"
          placeholder="Enrollment Date"
          value={formData.enrollment_date}
          onChange={(e) => setFormData({...formData, enrollment_date: e.target.value })}
          className="border p-2 mr-2"
        />
        <input
          type="text"
          placeholder="Courses IDs (comma separated)"
          value={formData.courses.join(', ')}
          onChange={(e) => setFormData({...formData, courses: e.target.value.split(',').map(s => Number(s.trim())).filter(n => !isNaN(n) && n > 0) })}
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {editingId ? 'Update' : 'Create'} Student
        </button>
        {editingId && (
          <button type="button" onClick={() => {setEditingId(null); setFormData({first_name:'',last_name:'',email:'',enrollment_date:'',courses:[]});}} className="bg-gray-500 text-white p-2 rounded ml-2">
            Cancel
          </button>
        )}
      </form>
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">First Name</th>
            <th className="border p-2">Last Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Enrollment Date</th>
            <th className="border p-2">Courses</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((student) => (
            <tr key={student.id}>
              <td className="border p-2">{student.id}</td>
              <td className="border p-2">{student.first_name}</td>
              <td className="border p-2">{student.last_name}</td>
              <td className="border p-2">{student.email}</td>
              <td className="border p-2">{student.enrollment_date}</td>
              <td className="border p-2">{student.courses.join(', ')}</td>
              <td className="border p-2">
                <button onClick={() => handleEdit(student as Student)} className="bg-green-500 text-white p-1 rounded mr-1">Edit</button>
                <button onClick={() => handleDelete(student.id!)} className="bg-red-500 text-white p-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Students;
