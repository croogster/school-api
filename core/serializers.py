from rest_framework import serializers
from .models import Teacher, Course, Student

class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Teacher
        fields = ['id', 'first_name', 'last_name', 'email', 'department']

class CourseSerializer(serializers.ModelSerializer):
    # This allows you to see the list of teachers when viewing a course
    teachers = TeacherSerializer(many=True, read_only=True)

    class Meta:
        model = Course
        fields = ['id', 'name', 'course_code', 'description', 'credits', 'teachers']

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = ['id', 'first_name', 'last_name', 'email', 'enrollment_date', 'courses']