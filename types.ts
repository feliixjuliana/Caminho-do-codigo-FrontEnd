export interface Course {
  _id: string;
  title: string;
  category: string;
  imageUrl: string;
  courseUrl: string;
  description: string;
  isFree: boolean;
}

export interface CourseProps {
  title: string;
  category: string;
  imageUrl: string;
  courseUrl: string;
  description: string;
  isFree: boolean;
}
