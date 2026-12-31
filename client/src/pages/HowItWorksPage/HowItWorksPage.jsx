import OffersListItem from '../../components/OffersListItem/OffersListItem';
import offers from './offers.json';
import steps from './steps.json';
import styles from './HowItWorksPage.module.sass';
import CONSTANTS from '../../constants';
import StepsListItem from '../../components/StepsListItem/StepsListItem';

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
        <ul className={styles.faqsTabs}>
          <li>
            <a href='#launching-a-contest'>Launching A Contest</a>
          </li>
          <li>
            <a href='#buying-from-marketplace'>Buying From Marketplace</a>
          </li>
          <li>
            <a href=''>Managed Contests</a>
          </li>
          <li>
            <a href=''>For Creatives</a>
          </li>
        </ul>
        <h4 id='launching-a-contest'>Launching A Contest</h4>
        <div className={styles.container}>
          <ul>
            <li>
              <p className={styles.question}>
                How long does it take to start receiving submissions?
              </p>
              <div className={styles.answer}>
                <p>
                  For Naming contests, you will start receiving your submissions
                  within few minutes of launching your contest. Since our
                  creatives are located across the globe, you can expect to
                  receive submissions 24 X 7 throughout the duration of the
                  brainstorming phase.
                </p>
              </div>
            </li>
            <li>
              <p>How long do Naming Contests last?</p>
            </li>
            <li>
              <p>Where are the creatives located?</p>
            </li>
            <li>
              <p>What if I do not like any submissions?</p>
              <div className={styles.answer}>
                <p>
                  While it is unusually rare that you will not like any names
                  provided, we have a few options in case this problem occurs:
                </p>
                <ul>
                  <li>
                    If the contest ends and you have not yet found a name that
                    you’d like to move forward with, we can provide
                    complimentary extension of your contest as well as a
                    complimentary consultation with one of our branding
                    consultants (a $99 value).
                  </li>
                  <li>
                    By exploring our premium domain marketplace you can apply
                    the contest award towards the purchase of any name listed
                    for sale.
                  </li>
                  <li>
                    f you choose the Gold package or Platinum package and keep
                    the contest as 'Not Guaranteed', you can request a partial
                    refund if you choose not to move forward with any name from
                    you project. (Please note that the refund is for the contest
                    award). Here is a link to our <a href=''>Refund Policy</a>
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p>How much does it cost?</p>
            </li>
            <li>
              <p>
                I need both a Name and a Logo. Do you offer any discount for
                multiple contests?
              </p>
            </li>
            <li>
              <p>What if I want to keep my business idea private?</p>
            </li>
            <li>
              <p>Can you serve customers outside the US?</p>
            </li>
            <li>
              <p>Can I see any examples?</p>
            </li>
          </ul>
        </div>
        <h4 id='buying-from-marketplace'>Buying From Marketplace</h4>
      </section>
    </main>
  );
}

export default HowItWorksPage;
