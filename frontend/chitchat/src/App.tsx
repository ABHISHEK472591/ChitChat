import  { useEffect,useState,useRef } from 'react'
import './App.css'


function App() {
  const [messages, setMessages] = useState(["hi there", "hello"])  
  const wsRef = useRef();
  const inputRef = useRef();

   useEffect(() => {
       const ws = new WebSocket('ws://localhost:8080');
       ws.onmessage = (event) => {
        setMessages(m => [...m, event.data]);
       }
       wsRef.current = ws;

       ws.onopen = () => {
        ws.send(JSON.stringify({
          type: "join",
          payload: {
            roomId: "red"
          }
        }))
       }

       return  () => {
         ws.close();
       }

   },[])

  return (
    <div className='h-screen bg-white'>
      <div className='h-[88vh] bg-green-100'>
        <div className='flex justify-between items-center p-4 bg-blue-500 text-white'>
          <h1 className='text-xl font-bold'>ChatKaro.com</h1>
          <button className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'>
            Logout
          </button>
        </div>
        <div className='p-4 overflow-y-auto h-full'>
          {/* Chat messages will go here */}
        {messages.map(message => <div className='m-8'> 
         <span className='bg-white text-black rounded p-4 '>            
           {message} 
         </span>
       </div>)}
        </div>
      </div>
      <div className='w-full bg-white flex p-4'>
        <input ref = {inputRef} id = "message" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"></input>
       <button onClick = {() => {
        const message = inputRef.current?.value;
        wsRef.current.send(JSON.stringify({ 
          type: "chat",
          payload: {
            message: message
          }
        }))
       }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded">
  Send Message
</button>
         
      </div>
    </div>
  );
}


export default App
