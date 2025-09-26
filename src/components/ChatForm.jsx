import React from 'react';
import {useRef} from 'react';

const ChatForm = ({chatHistory, setChatHistory , generateBotResponse}) => {
 const inputRef = useRef();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if(!userMessage) return;
        inputRef.current.value = '';
        //update chat history with user message
        setChatHistory(history => [...history, {role: "user", text:userMessage}]);
       
        // bot response after a delay
        setTimeout(()=> {
            setChatHistory((history) => [...history, {role: "model", text:"Thinking......"}]),
            // genrate bot response 
            generateBotResponse([...chatHistory,{role: "user", text:userMessage}]);
        },600);
        
        
      }
  return (
    <div> 
        <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
          <input  ref={inputRef}   type="text"placeholder="Message....." className="message-input" required />
          <button><span class="material-symbols-outlined">arrow_upward</span></button>
          </form> 
        </div>
  )
}

export default ChatForm