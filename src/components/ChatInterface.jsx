import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

const generalKnowledge = [
  {
    keywords: ['tax', 'w2', 'w-2', '1099', 'withholding'],
    response: "Tax documents for the current year are available in the 'Tax Documents' section."
  },
  {
    keywords: ['direct deposit', 'bank', 'account', 'routing'],
    response: "To update your direct deposit, go to 'Payment Methods' in your profile."
  },
  {
    keywords: ['401k', 'retirement', 'match', 'pension'],
    response: "The company matches 401(k) contributions up to 5% of your salary."
  },
  {
    keywords: ['hi', 'hello', 'hey', 'greetings'],
    response: "Hello! I am your AI Payroll Support Agent. How can I assist you today?"
  }
];

export default function ChatInterface({ currentUser }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'agent',
      text: `Hello ${currentUser.data.name}! I see you are logged in as a ${currentUser.type.toUpperCase()}. How can I assist you today?`,
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Reset chat when user changes
  useEffect(() => {
    setMessages([
      {
        id: Date.now(),
        sender: 'agent',
        text: `Welcome back, ${currentUser.data.name}. You are now in the ${currentUser.type.toUpperCase()} context. How can I assist you?`,
      },
    ]);
  }, [currentUser]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const lowerInput = userMessage.text.toLowerCase();
      let responseText = "I'm sorry, I couldn't find a specific answer to that. Could you please rephrase?";
      const data = currentUser.data;

      // Role-specific Data Queries
      if (currentUser.type === 'employee') {
        if (lowerInput.includes('pto') || lowerInput.includes('leave') || lowerInput.includes('vacation')) {
          responseText = `${data.name}, you currently have ${data.ptoBalance} of PTO and ${data.sickLeaveBalance} of sick leave remaining.`;
        } else if (lowerInput.includes('salary') || lowerInput.includes('pay') || lowerInput.includes('earn')) {
          responseText = `Your current base salary is ${data.salary}. Your last payslip was on ${data.lastPayslip.date} for a net amount of ${data.lastPayslip.netPay}, deposited to ${data.directDeposit.bank}.`;
        } else if (lowerInput.includes('who am i') || lowerInput.includes('my info')) {
           responseText = `You are ${data.name}, Employee ID: ${data.id} in the ${data.department} department.`;
        }
      } else if (currentUser.type === 'hr') {
        if (lowerInput.includes('headcount') || lowerInput.includes('employees')) {
          responseText = `Hello ${data.name}. We currently have ${data.companyStats.totalEmployees} active employees across ${data.companyStats.activeDepartments} departments. We also have ${data.companyStats.openRoles} open roles.`;
        } else if (lowerInput.includes('payroll date') || lowerInput.includes('when is payroll')) {
          responseText = `The next company-wide payroll processing date is ${data.payrollProcessingDate}.`;
        } else if (lowerInput.includes('holiday')) {
          responseText = `Upcoming holidays are: ${data.upcomingHolidays.join(', ')}.`;
        }
      } else if (currentUser.type === 'admin') {
        if (lowerInput.includes('status') || lowerInput.includes('system') || lowerInput.includes('uptime')) {
          responseText = `System Status: The database is ${data.databaseStatus}. Uptime is currently ${data.systemUptime} with ${data.activeSessions} active sessions.`;
        } else if (lowerInput.includes('ticket') || lowerInput.includes('issue')) {
          responseText = `There are currently ${data.unresolvedTickets} unresolved support tickets.`;
        } else if (lowerInput.includes('agent usage') || lowerInput.includes('queries')) {
          responseText = `The AI agent has handled ${data.agentQueriesToday} queries today.`;
        }
      }

      // Fallback
      if (responseText.includes("I'm sorry")) {
        for (const entry of generalKnowledge) {
          if (entry.keywords.some(keyword => lowerInput.includes(keyword))) {
            responseText = entry.response;
            break;
          }
        }
      }

      const agentMessage = {
        id: Date.now() + 1,
        sender: 'agent',
        text: responseText,
      };

      setMessages((prev) => [...prev, agentMessage]);
    }, 800);
  };

  return (
    <div className="chat-container glass-panel">
      <div className="messages-area">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', fontSize: '0.875rem', opacity: 0.8 }}>
              {msg.sender === 'agent' ? <Bot size={16} /> : <User size={16} />}
              <span>{msg.sender === 'agent' ? 'Payroll AI' : currentUser.data.name}</span>
            </div>
            <div>{msg.text}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-area">
        <input
          type="text"
          className="chat-input"
          placeholder={`Ask a question as ${currentUser.data.name}...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="send-btn" onClick={handleSend}>
          <Send size={18} style={{ marginRight: '0.5rem' }} /> Send
        </button>
      </div>
    </div>
  );
}
