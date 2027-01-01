import OffersListItem from '../../components/OffersListItem/OffersListItem';
import StepsListItem from '../../components/StepsListItem/StepsListItem';
import FAQContent from '../../components/FAQContent/FAQContent';
import offers from './offers.json';
import steps from './steps.json';
import styles from './HowItWorksPage.module.sass';
import CONSTANTS from '../../constants';

const { STATIC_IMAGES_PATH } = CONSTANTS;

function HowItWorksPage () {
  return (
    <main className={styles.howItWorksPage}>
      <section className={styles.headerBlock}>
        <div className={styles.container}>
          <div className={styles.headerGroup}>
            <div className={styles.left}>
              <h4>World's #1 Naming Platform</h4>
              <h1>How Does Atom Work?</h1>
              <p>
                Atom helps you come up with a great name for your business by
                combining the power of crowdsourcing with sophisticated
                technology and Agency-level validation services.
              </p>
            </div>
            <div className={styles.right}>
              <div className={styles.videoBox}>
                <iframe
                  allow='accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;'
                  allowFullScreen={true}
                  data-categories='unclassified'
                  data-has-derived-categories='1'
                  data-termly-iframe-id='termly-iframe-0'
                  data-autoblock-ignore='1'
                  src='https://iframe.mediadelivery.net/embed/239474/327efcdd-b1a2-4891-b274-974787ae8362?autoplay=false&amp;loop=false&amp;muted=false&amp;preload=true&amp;responsive=true'
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.offersBlock}>
        <div className={styles.container}>
          <div className={styles.caption}>
            <span>Our Services</span>
            <h2>3 Ways To Use Atom</h2>
            <p>
              Atom offers 3 ways to get you a perfect name for your business.
            </p>
          </div>
          <ul className={styles.offersList}>
            {offers.map((o, i) => (
              <OffersListItem
                key={i}
                imgSrc={o.imgSrc}
                title={o.title}
                body={o.body}
                buttonText={o.buttonText}
              />
            ))}
          </ul>
        </div>
      </section>
      <section className={styles.stepsBlock}>
        <div className={styles.container}>
          <div className={styles.caption}>
            <img src={`${STATIC_IMAGES_PATH}icon-steps.svg`} alt='SVG' />
            <h3>How Do Naming Contests Work?</h3>
          </div>
          <ol className={styles.stepsList}>
            {steps.map((s, i) => (
              <StepsListItem
                key={i}
                title={`Step ${i + 1}`}
                body={s.body}
                isLast={i === steps.length - 1}
              />
            ))}
          </ol>
        </div>
      </section>
      <section className={styles.faqBlock}>
        <div className={styles.caption}>
          <h3>Frequently Asked Questions</h3>
        </div>

        <FAQContent
          classes={{
            container: styles.container,
          }}
        />
      </section>
    </main>
  );
}

export default HowItWorksPage;
