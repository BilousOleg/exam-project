import { useState } from 'react';
import classNames from 'classnames';
import styles from './FAQContent.module.sass';

function FAQItem ({ question, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className={classNames(styles.faqItem, {
        [styles.open]: isOpen,
      })}
    >
      <p className={styles.question} onClick={() => setIsOpen(prev => !prev)}>
        {question}
      </p>

      <div className={styles.answer}>{children}</div>
    </li>
  );
}

export default FAQItem;
