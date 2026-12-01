/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from './ScheduleSummary';

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    if (alreadyAdded) return;

    //selectedCourses.push(course); <-- having this pushes twice
    setSelectedCourses([...selectedCourses, course]);
     
  }

  
  function onRemoveCourse(courseId){
    setSelectedCourses((prevCourse) => prevCourse.filter((item) => item.id !== courseId));
  };

  
  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      <div>Schedule Summary</div>
      <ScheduleSummary selectedCourses={selectedCourses} onRemoveCourse={onRemoveCourse}/>

    </main>
  );
}

export default App;
