import Header from "./components/Header";
// import Course from "./components/Course";
// import Total from "./components/Total";

const App = () => {
  const course = [
    {
      id: 0,
      name: "Web development Curriculum"
    },
    {
      id: 1,
      name: "Half Stack application development",
      parts: [
        {
          name: "Fundamentals of React",
          exercises: 10,
          id: 1,
        },
        {
          name: "Using props to pass data",
          exercises: 7,
          id: 2,
        },
        {
          name: "State of a component",
          exercises: 14,
          id: 3,
        },
        {
          name: "Redux",
          exercises: 11,
          id: 4,
        },
      ],
    },
    {
      id: 2,
      name: "Node.js",
      parts: [
        {
          name: "Routing",
          exercises: 3,
          id: 1,
        },
        {
          name: "Middleware",
          exercises: 7,
          id: 2,
        },
      ],
    },
  ];

  return (
    <div>
      <Header course={course.name} />
      {/* <Course parts={course.parts} />
      <Total parts={course.parts} /> */}
    </div>
  );
};

export default App;
