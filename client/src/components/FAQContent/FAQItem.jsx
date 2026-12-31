import styles from './FAQContent.module.sass';

function FAQItem ({ question, children }) {
  return (
    <li>
      <p className={styles.question}>{question}</p>
      <div className={styles.answer}>{children}</div>
    </li>
  );
}

export default FAQItem;
