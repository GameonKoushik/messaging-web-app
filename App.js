import { useEffect, useState } from 'react';
import './App.css';
import { Button, FormControl, InputLabel, Input } from '@mui/material';
import Message from './Message';
import { db } from './firebase';
import firebase from 'firebase';
// import FlipMove from 'react-flip-move';


function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState('');

  useEffect(() => {
    // run once when the app component loads 
    db.collection('messages')
      .orderBy('timestamp', 'desc')
      .onSnapshot(snapshot => {
        setMessages(snapshot.docs.map(doc => ({ id: doc.id, message: doc.data() })));
      });
  }, []);

  useEffect(() => {
    //Run code her..
    setUsername(prompt('Please enter your name'));
    // if its blank inside [], this code runs once when the app component loads
  }, []) // Condition

  const sendMessage = (event) => {

    // All the logic to send a message goes

    event.preventDefault();

    db.collection('messages').add({

      message: input,
      username: username,
      timestamp: firebase.firestore.FieldValue.serverTimestamp()

    });

    setInput('');
  }

  return (
    <div className='App'>
      <h1>Messenger</h1>
      <h2>Welcome {username}</h2>

      <form className='app_form'>

        <FormControl className='app_formControl'>
          {/* <InputLabel>Enter a message..</InputLabel> */}
          <Input className='app_input' placeholder='Enter a message...' value={input} onChange={event => setInput(event.target.value)} />
          
          
          
          <Button className='app_iconButton' disabled={!input} variant="contained" color="primary" type='submit' onClick={sendMessage}>Send</Button>
        </FormControl>

      </form>

      {
        messages.map(({ id, message }) => (
          <Message key={id} username={username} message={message} />
        ))
      }

    </div>
  );
}

export default App;
