import React from 'react'

function Parts(props) {
  console.log('props state for parts', props);

  return (
    <div>
	  {props.name} {props.exercises}
    </div>
  )
}

export default Parts
