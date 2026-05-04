import axios from 'axios';
import React from "react";
import './css/chat.css';

const aiIcon = "https://static.vecteezy.com/system/resources/previews/041/655/340/non_2x/girl-chef-kawaii-cartoon-vector.jpg";  
const userIcon = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbxzNMKq21_yhXEfs13bz1ivZRaEW6j9MOUA&s";  

const ChatComponent = ({ items }) => {
  const [messages, setMessages] = React.useState([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const chatEndRef = React.useRef(null);
  const [sessionId, setSessionId] = React.useState(Date.now().toString());

  const fetchInitialMessage = async () => {
    try {
      const itemDescriptions = items.map(
        (item) => `${item.item_name} (${item.item_type}): $${item.price}, Quantity: ${item.quantity}, Discount: ${item.discount_percentage}%`
      ).join("\n");
  
      const promptWithItems = `Our food store is ROOBINZ.Your name is Senu .You help customers to help select foods in the store . Be Positive and Uplifting ,Inviting and Open , Personalized and Confident Recommendations .Currently we have these foods with details :\n${itemDescriptions}\nGreet the customer warmly and ask about food preference Burgers ,Rice or Beverage .`;
  
      const chatResponse = await axios.post("http://localhost:8020/api/chat", {
        sessionId,
        prompt: promptWithItems,
      });
  
      const aiMessage = { role: "ai", text: chatResponse.data.result };
      setMessages([aiMessage]);
    } catch (err) {
      console.error("Failed to fetch initial message:", err);
      setError("Failed to load initial message");
    }
  };

  React.useEffect(() => {
    fetchInitialMessage();
  }, [items, sessionId]);

  // Automatically scroll to the latest message
  React.useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleInputChange = (event) => {
    setInput(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim()) return;
  
    setLoading(true);
    setError(null);
  
    const userMessage = { role: "user", text: input };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
  
    const fetchResponse = async (retryCount = 0) => {
      try {
        const promptWithUserInput = `The customer asked: "${input}".You do not talk about anything else other than this shop and foods.If user asks irrelevant things respectively decline to answer.You short and simple answers.Use emojis .Be cute`;
  
        const response = await axios.post("http://localhost:8020/api/chat", {
          sessionId,
          prompt: promptWithUserInput,
        });
  
        const aiMessage = { role: "ai", text: response.data.result };
        setMessages((prevMessages) => [...prevMessages, aiMessage]);
        setInput(""); // Clear the input after sending the message
      } catch (err) {
        if (retryCount < 3) {
          setTimeout(() => fetchResponse(retryCount + 1), 1000);
        } else {
          setMessages([]);
          setInput("");
          setSessionId(Date.now().toString());
          fetchInitialMessage();
          setError("Failed to get a response. Restarting chat.");
        }
      } finally {
        setLoading(false);
      }
    };
  
    fetchResponse();
  };

  return (
    <div>
      <button className="chat-open-button" onClick={() => setIsChatOpen(!isChatOpen)}>
        {/* Add button content if needed */}
      </button>

      {isChatOpen && (
        <div className="chat-popup">
          <div className="chat-header">
            <img src={aiIcon} alt="AI Icon" className="profile-icon" style={{ height: '100px', width: '100px' }} />
            <h2 style={{ color: 'white' }}>Meet Senu</h2>
            <button className="close-button" onClick={() => setIsChatOpen(false)}>
              X
            </button>
          </div>
          <div className="chat-body">
            <div className="chat-messages">
              {messages.map((msg, index) => (
                <div key={index} className={`chat-message ${msg.role}`}>
                  {msg.role === "ai" && (
                    <div className="message-container">
                      <img src={aiIcon} alt="AI Icon" className="profile-icon" />
                      <div className="ai-message">
                        <div className="ai-text">{msg.text}</div>
                      </div>
                    </div>
                  )}
                  {msg.role === "user" && (
                    <div className="message-container user">
                      <div className="user-message">
                        <div className="user-text">{msg.text}</div>
                      </div>
                      <img src={userIcon} alt="User Icon" className="profile-icon" />
                    </div>
                  )}
                </div>
              ))}
              {loading && <div className="loading">Typing...</div>}
              {error && <div className="error">{error}</div>}
              <div ref={chatEndRef} />
              <form onSubmit={handleSubmit} className="chat-form">
                <textarea
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Ask Senu..."
                  rows="1"
                  className="chat-input"
                />
                <button type="submit" className="send-button" disabled={loading}>
                  {loading ? "Sending..." : "Ask"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatComponent;
