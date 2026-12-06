import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: JSX.Element;
};

const FeatureList: FeatureItem[] = [
  
  {
    title: 'Swamiye Saranam Ayyappa',
    Svg: require('@site/static/img/iyappan.svg').default,
    description: (
      <>
       
லோக வீரம் மஹா பூஜ்யம்<br />
ஸர்வ ரக்ஷா கரம் விபும்<br />
பார்வதி ஹ்ருதயா னந்தம்<br />
சாஸ்தாரம் ப்ரண மாம்யஹம்<br />
ஸ்வாமியே சரணம் ஐயப்பா<br />
<br />
விப்ர பூஜ்யம் விச்வ வந்தியம்<br />
விஷ்ணு சம்போ ப்ரியம் ஸுதம்<br />
க்ஷிப்ரப்ர ஸாத நிரதம்<br />
சாஸ்தாரம் ப்ரண மாம்யஹம்<br />
<br />
மத்த மாதங்க கமனம்<br />
காருண்யா ம்ருத பூரிதம்<br />
ஸர்வ விக்ன ஹரம் தேவம்<br />
சாஸ்தாரம் ப்ரண மாம்யஹம்<br />
<br />
அஸ்மத் குலேச்வரம் தேவம்<br />
அஸ்மத் சத்ரு வினாசனம்<br />
அஷ்ம திஷ்டப் பிரதா தாரம்<br />
சாஸ்தாரம் ப்ரண மாம்யஹம்<br />
<br/>
பாண்டேச வம்ச திலகம்<br />
கேரளே கேளி விக்ரஹம்<br />
ஆர்த்தத்ராண பரம் தேவம்<br />
சாஸ்தாரம் ப்ரண மாம்யஹம்<br />
<br />
பஞ்சரத்னாக்கிய மேத தத்தியோ<br />
நித்தம் சுத்தபடே நர!<br />
தஸ்ய பிரஸன்னோ பகவான்<br />
சாஸ்தா வஸ்தி மானஸே<br />
<br />
யஸ்ய தன்வந்தரீ மாதா<br />
பிதா ருத்ரோ பிஷக்தம :<br />
தம் சாஸ்தாரம் அகம் வந்தே<br />
மஹா வைத்யம் தயா நிதம்<br />
ஸ்வாமியே சரணம் ஐயப்பா<br />
<br />
ஸ்ரீ பூதநாத சாத நந்தா ஸவத பூத தயாபரா<br />
ரக்ஷ ரக்ஷ மஹா பாஹோ சாஸ்திரே துப்யம் நமோ நம.<br />
ஸ்வாமியே சரணம் ஐயப்பா<br />
      </>
    ),
  }
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
