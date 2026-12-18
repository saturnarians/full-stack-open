import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');


  const handleNameChange = (e) => {
	  setNewName(e.target.value);
 }

 const handleNumberChange = (e) => {
    setNewNumber(e.target.value);
 }

 const addDetails = (e) => {
	e.preventDefault();
	  console.log('addDetails triggered, newName:', newName, newNumber);

    const trimmedName = newName.trim() && newNumber.trim();
if (!trimmedName) return; 

		const personObject = {
		name: newName.trim(),
    number: newNumber.trim(),
		id: persons.length + 1,
		};
    
		  setPersons([...persons, personObject]);
		  setNewName("");
      setNewNumber("");
      
    alert(`${newName} has been added to the phonebook`);
	  }



  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addDetails} >
        <div>
          name: <input type="text" value={newName} onChange={handleNameChange} />
        </div>
        <div>
          number: <input type="tel" autocomplete='tel' value={newNumber} onChange={handleNumberChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <ul>
        {persons.map(person => (
          <li key={person.name}>{person.name} {person.number}</li>
        ))}
      </ul>
    </div>
  )
}

export default App;
