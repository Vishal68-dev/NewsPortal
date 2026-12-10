import { BRAND } from '../../constants';
import { Title } from '../common';
import { Logo } from './Navbar';

export default function AboutUs() {
  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="About" b="Us" icon="info-circle-fill" />
        <p className="text-center small text-muted">Everything you need to stay updated, in one place.</p>
        <div className="card shadow-sm p-4">
          <div className="row g-4 align-items-center">
            <div className="col-md-4 text-center"><Logo /></div>
            <div className="col-md-8">
              <p>{BRAND.first} {BRAND.second} is an online news portal where readers can browse the latest news by category and city, watch video news and explore the image gallery.</p>
              <p>Registered users can post their own news stories. Every story is reviewed by an admin before it is published, so readers see only verified content.</p>
              <p className="mb-0">The portal is built with React, Node.js, Express and MongoDB, and works on both mobile and desktop.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
