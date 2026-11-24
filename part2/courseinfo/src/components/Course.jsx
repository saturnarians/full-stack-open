import Part from "./Parts";

const Course = ({ courses }) => {
  const coursesWithParts = courses.filter((course) => Array.isArray(course.parts));

  return (
    <section>
      {coursesWithParts.map((course) => (
        <article key={course.id}>
          <h2>{course.name}</h2>
          <ul>
            {course.parts.map((part) => (
              <Part
                key={`${course.id}-${part.id}`}
                name={part.name}
                exercises={part.exercises}
              />
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
};

export default Course;