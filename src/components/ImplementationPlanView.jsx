import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

export default function ImplementationPlanView() {
  const [content, setContent] = useState('Loading implementation plan...');

  useEffect(() => {
    fetch('/implementation_plan.md')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to load plan');
        }
        return res.text();
      })
      .then((text) => setContent(text))
      .catch((err) => setContent(`Error loading implementation plan: ${err.message}`));
  }, []);

  return (
    <div className="plan-container glass-panel">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
