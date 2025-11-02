import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <a
      href={course.courseUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:shadow-pink-200/50 transition-all duration-300 ease-in-out transform hover:-translate-y-1 border border-gray-200 hover:border-pink-300"
    >
      <div className="relative">
        <img
          src={course.imageUrl || 'https://picsum.photos/600/400'}
          alt={`Capa do curso ${course.title}`}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {course.isFree && (
          <span className="absolute top-3 right-3 bg-pink-400 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md">
            GRATUITO
          </span>
        )}
         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      <div className="p-5">
         <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {course.category}
        </span>
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-pink-600 transition-colors duration-300 mb-2 truncate">
          {course.title}
        </h3>
        <p className="text-gray-600 text-sm h-20 overflow-hidden text-ellipsis">
          {course.description}
        </p>
      </div>
    </a>
  );
};

export default CourseCard;