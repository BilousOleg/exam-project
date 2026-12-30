import classNames from 'classnames';
import styles from './StepsListItem.module.sass';

function StepsListItem ({ title, body, isLast }) {
  return (
    <li>
      <article
        className={classNames(styles.stepCard, { [styles.lastStep]: isLast })}
      >
        <span className={styles.stepTitle}>{title}</span>
        <p>{body}</p>
      </article>
    </li>
  );
}

export default StepsListItem;
