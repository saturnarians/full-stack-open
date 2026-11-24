const Part = ({ name, exercises }) => {
  return (
    <li>
      {name} — <strong>{exercises}</strong> exercises
    </li>
  );
};

export default Part;