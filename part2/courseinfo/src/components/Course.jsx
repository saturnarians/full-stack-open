import React from 'react'
import Parts from './Parts'

function Course(props) {
	console.log('props state for course', props);
  return (
    <div>
	  {props.parts.map((part) => (
		  <div key={part.id}>
	  <Parts name={props.parts[0].name} exercises={props.parts[0].exercises} />
    <Parts name={props.parts[1].name} exercises={props.parts[1].exercises} />
    <Parts name={props.parts[2].name} exercises={props.parts[2].exercises} />
    <Parts name={props.parts[3].name} exercises={props.parts[3].exercises} />
    </div>
	  )
	  )}
		  </div>
  )
}

export default Course;
