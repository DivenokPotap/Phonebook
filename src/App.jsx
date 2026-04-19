import { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import './App.css';

const List = ({ contact = [], DeleteContact }) => {
  return (
    <ul className="list">
      {contact.map(item => (
        <li key={item.id}>
          {item.name}: {item.number}
          <button
            className="Delete"
            onClick={() => DeleteContact(item.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

function App() {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [contact, setContact] = useState(() => {
    const saved = localStorage.getItem('contacts');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
          { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
          { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
          { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
        ];
  });

  const handleChange = e => {
    const { name, value } = e.target;

    if (name === 'name') setName(value);
    if (name === 'number') setNumber(value);
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!name || !number) return;

    const newContact = {
      id: nanoid(),
      name,
      number,
    };

    setContact(prev => [...prev, newContact]);

    setName('');
    setNumber('');
  };

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contact));
  }, [contact]);

  const DeleteContact = (id) => {
    setContact(prev => prev.filter(item => item.id !== id));
  };

  return (
    <>
      <h1>Phonebook</h1>

      <div className="phonebook">
        <form onSubmit={handleSubmit}>
          <p>Name</p>
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleChange}
            required
          />

          <p>Number</p>
          <input
            type="tel"
            name="number"
            value={number}
            onChange={handleChange}
            required
          />

          <button className="add">Add contact</button>
        </form>
      </div>

      <List contact={contact} DeleteContact={DeleteContact} />
    </>
  );
}

export default App;