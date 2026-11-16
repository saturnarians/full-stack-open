import React from 'react'

function Total(props) {
    console.log('props state for total:', props);

	const totalExercises = props.parts.reduce((sum, part) => {
         console.log('totalExercises ', sum, part);
        return sum + part.exercises;
    }, 0);

  return (
    <div>total of {totalExercises} exercises</div>
  )
}

export default Total;
