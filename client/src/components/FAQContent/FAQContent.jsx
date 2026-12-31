import styles from './FAQContent.module.sass';

function FAQContent () {
  return (
    <>
      <ul className={styles.faqTabs}>
        <li>
          <a href=''>Launching A Contest</a>
        </li>
        <li>
          <a href=''>Buying From Marketplace</a>
        </li>
        <li>
          <a href=''>Managed Contests</a>
        </li>
        <li>
          <a href=''>For Creatives</a>
        </li>
      </ul>
    </>
  );
}

export default FAQContent;
