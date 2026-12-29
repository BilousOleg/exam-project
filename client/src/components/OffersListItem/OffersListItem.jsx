import styles from './OffersListItem.module.sass';
import CONSTANTS from '../../constants';

const { STATIC_IMAGES_PATH } = CONSTANTS;

function OffersListItem ({ imgSrc, title, body, buttonText }) {
  return (
    <li>
      <article className={styles.offerCard}>
        <div>
          <img src={STATIC_IMAGES_PATH + imgSrc} alt={title} />
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
        <a href='' className={styles.offerButton}>
          <span>{buttonText}</span>
          <span className={styles.arrowIconRight}></span>
        </a>
      </article>
    </li>
  );
}

export default OffersListItem;
