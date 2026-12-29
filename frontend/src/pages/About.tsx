import BookButton from '../components/BookButton';
import HousePhotos from '../components/HousePhotos';
import Included from '../components/Included';
import PageIntro from '../components/PageIntro';
import Practical from '../components/Practical';
import { useSectionTracking } from '../hooks/useSectionTracking';

export default function About() {
  const storyRef = useSectionTracking('Our Story');
  return (
    <>
      <PageIntro title="The house at Calm Rest" photo="aerial" alt="Calm Rest from above, among coconut palms">
        <p>A small guesthouse in Midigama with balconies, a garden and a terrace. Come to surf, to work, or to do very little.</p>
      </PageIntro>
      <section ref={storyRef} className="wrap pb-20 sm:pb-28">
        <h2 className="title mb-8">Photos</h2>
        <HousePhotos grid />
      </section>
      <section className="section bg-cream">
        <div className="wrap">
          <h2 className="title mb-8">What you get</h2>
          <Included />
        </div>
      </section>
      <section className="section wrap max-w-[52rem]">
        <h2 className="title mb-6">Times and house rules</h2>
        <Practical />
        <BookButton placement="house" className="btn-gold mt-10" />
      </section>
    </>
  );
}
