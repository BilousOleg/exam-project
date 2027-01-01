import { useState } from 'react';
import classNames from 'classnames';
import FAQItem from './FAQItem';
import faqSections from './faqData';
import styles from './FAQContent.module.sass';

function FAQContent ({ classes }) {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <>
      <ul className={styles.faqsTabs}>
        {faqSections.map(section => (
          <li key={section.id}>
            <a
              className={classNames(styles.faqsTab, {
                [styles.active]: activeTab === section.id,
              })}
              href={`#${section.id}`}
              onClick={() => setActiveTab(section.id)}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>

      {faqSections.map(section => (
        <section className={styles.faqsSection} key={section.id}>
          <h4 id={section.id}>{section.title}</h4>

          <div className={classes.container}>
            <div className={styles.inner}>
              <ul>
                {section.questions.map((item, index) => (
                  <FAQItem key={index} question={item.question}>
                    {item.answer}
                  </FAQItem>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

export default FAQContent;
