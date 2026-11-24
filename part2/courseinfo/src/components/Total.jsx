const Total = ({ courses }) => {
  const totalExercises = courses
    .flatMap((course) => course.parts || [])
    .reduce((sum, part) => sum + part.exercises, 0);

  return (
    <p>
      <strong>Total number of exercises: {totalExercises}</strong>
    </p>
  );
};

export default Total;