from rest_framework import serializers
from .models import Teacher, Course, Student

class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Teacher
        fields = '__all__'

class CourseSerializer(serializers.ModelSerializer):
    # This shows the teacher's name in the list instead of just an ID
    teacher_name = serializers.ReadOnlyField(source='teacher.first_name')

    class Meta:
        model = Course
        fields = ['id', 'name', 'course_code', 'description', 'credits', 'teacher', 'teacher_name']

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = ['id', 'first_name', 'last_name', 'email', 'enrollment_date', 'courses']