import './App.css'
import { Greet } from './components/Greet'
import { Person } from './components/person'
import { PersonList } from './components/PersonList'
import { Status } from './components/Status'
import { Heading } from './components/Heading';
import { Oscar } from './components/Oscar';

function App() {
  const personName = { first: 'Bruce', last: 'Wayne' }
  const nameList =[
    { first: 'Clark', last: 'Kent' },
    { first: 'Diana', last: 'Prince' },
    { first: 'Barry', last: 'Allen' }
  ]
  

  return (
    <div className="App">
      <Greet name="zeez" messageCount={20} isloggedin={false} />
      <Person name={personName}/>
      <PersonList names={nameList} />
      <Status status='loading' />
      <Heading>Placeholder text</Heading>
      <Oscar>
        <Heading>Oscar goes to Leonardo DiCaprio!</Heading>
      </Oscar>
    </div>
  )
}

export default App
