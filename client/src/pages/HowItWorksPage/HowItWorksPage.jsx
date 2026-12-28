import styles from './HowItWorksPage.module.sass';

function HowItWorksPage () {
  return (
    <main className={styles.howItWorksPage}>
      <section className={styles.headerBlock}>
        <div className={styles.headerGroup}>
          <div className={styles.left}>
            <h4>World's #1 Naming Platform</h4>
            <h1>How Does Atom Work?</h1>
            <p>
              Atom helps you come up with a great name for your business by
              combining the power of crowdsourcing with sophisticated technology
              and Agency-level validation services.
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
      </section>
      <section className={styles.mainBlock}></section>
      <section></section>
    </main>
  );
}

export default HowItWorksPage;
