import React, { useState } from "react";
import ChatBotIcon from "./components/ChatBotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";

const App = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [showChatbot, setShowChatbot] = useState(false);
  const generateBotResponse =(history)=>{
    console.log(history)
  }
  return (
    <div className={`container ${showChatbot ? 'show-chatbot' : ""  }`}>
      <button onClick={()=> setShowChatbot((prev) => !prev)} 
      id="chatbot-toggler">
       <span className="material-symbols-outlined">
              mode_comment
            </span>
            <span className="material-symbols-outlined">
              close
            </span>
      </button>
      <div className="chatbot-popup">
        {/*chatbot header */}
        <div className="chat-header">
          <div className="header-info">
            <ChatBotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button onClick={()=> setShowChatbot((prev) => !prev)}>
            <span className="material-symbols-outlined">
              keyboard_arrow_down
            </span>
          </button>
        </div>
        {/*chatbot body */}
        <div className="chat-body">
          <div className="message bot-message">
            <ChatBotIcon />
            <p className="message-text">
              Hey there 👋 <br /> How can I help you today?
            </p>
          </div>
          {chatHistory.map((chat, index) => (
  <ChatMessage key={index} chat={chat} />
))}
          
        </div>
        {/*chatbot footer */}
        <div className="chat-footer">

          <ChatForm  
          chatHistory={chatHistory}
          setChatHistory={setChatHistory}
           generateBotResponse={generateBotResponse}/>
        </div>
      </div>
    </div>
  );
};

export default App;
