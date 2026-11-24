const Header = ({ courses }) => {
  const mainTitle = courses[0]?.name || "Curriculum"; 
  const courseList = courses.slice(1); //

  return (
    <header>
      <h1>{mainTitle}</h1>
      <ul>
        {courseList.map((course) => (
          <li key={course.id}>{course.name}</li>
        ))}
      </ul>
    </header>
  );
};

export default Header;