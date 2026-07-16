import React, { useState } from 'react';
import Icon from './ui/Icon';
import { FAQS } from '../data/content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-head text-center">
          <span className="eyebrow">FAQ</span>
          <h2>Questions, answered</h2>
          <p>Can't find what you're looking for? Reach out through the form below.</p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className="card faq-item" data-open={isOpen} key={item.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  {item.question}
                  <Icon name="plus" size={18} className="faq-icon" />
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
