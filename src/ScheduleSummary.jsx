import React from "react";
import CourseList from "./CourseList";




function ScheduleSummary({ selectedCourses, onRemoveCourse }) {

    const total = selectedCourses.reduce(
        (sum,course) => sum + course.credits,0,
    );

    return (
    <div>
        <div className="schedule">
        {selectedCourses.length === 0 ? 
         (<div>You don't have any selected courses</div>) :
         (<ul>
           {selectedCourses.map((course)=>(
            <li key={course.id}>
                <div>
                    <h4>{course.code}</h4>
                    <p>
                        {course.title} ({course.credits} cr)
                    </p>
                    <button onClick={() => onRemoveCourse(course.id)}>
                        Remove
                    </button>
                </div>
            </li>
              ))}
            </ul>)
            }
        </div>

        <div className="credits">
            <span>
                Total Credits:
            </span>
            <strong> {total}</strong>
            {total > 16 ?
            (<strong> !!! WARNING: CREDIT OVERLOAD (over 16 credits added) !!!</strong>):(<div></div>)}
            
        </div>
    </div>

    
    );
}
export default ScheduleSummary;
