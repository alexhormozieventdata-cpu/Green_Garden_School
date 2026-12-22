import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PATNA_SEARCH_KEYWORDS } from '../data/seoKeywords';
import { SCHOOL_INFO } from '../data/schoolData';

const BASE_TITLE = 'Green Garden Global School';

const SEO_DATA = {
  '/': ['Best CBSE School in Jakariyapur, Patna', 'Green Garden Global School offers Play Group to Class X admission in Jakariyapur, Patna, Bihar.'],
  '/about-green-garden-global-school': ['About Green Garden Global School', 'Learn about Green Garden Global School, its CBSE curriculum, teaching approach and campus in Jakariyapur, Patna.'],
  '/cbse-curriculum-patna': ['CBSE School & Curriculum in Jakariyapur, Patna', 'Explore structured CBSE curriculum and academic learning from Primary to Class X in Patna.'],
  '/school-admission-jakariyapur-patna': ['School Admission in Jakariyapur, Patna', 'Admission information for Play Group, Nursery, LKG, UKG, Primary, Middle and Secondary classes in Patna.'],
  '/classes-play-group-patna': ['Play Group School in Patna', 'Joyful Play Group admission and early learning at Kids Garden School in Jakariyapur, Patna.'],
  '/nursery-school-jakariyapur': ['Nursery School in Jakariyapur, Patna', 'Activity-based Nursery admission and early childhood learning near Samptatchak and Agamkuan, Patna.'],
  '/lkg-school-jakariyapur': ['LKG School in Jakariyapur, Patna', 'LKG admission with phonics, foundational literacy and number readiness in Jakariyapur, Patna.'],
  '/ukg-school-jakariyapur': ['UKG School in Jakariyapur, Patna', 'UKG admission and school readiness program in Patna, Bihar.'],
  '/primary-school-jakariyapur-patna': ['Primary School in Jakariyapur, Patna', 'Primary school education for Classes I to V at Green Garden Global School.'],
  '/middle-school-jakariyapur-patna': ['Middle School in Jakariyapur, Patna', 'Middle school admission for Classes VI to VIII with structured CBSE learning in Patna.'],
  '/secondary-school-jakariyapur-patna': ['Secondary School in Jakariyapur, Patna', 'Secondary school admission for Classes IX and X in Jakariyapur, Patna.'],
  '/school-facilities-jakariyapur': ['School Facilities in Jakariyapur, Patna', 'Explore classrooms, library, sports and student facilities at Green Garden Global School.'],
  '/school-activities-patna': ['School Activities in Patna', 'Sports, cultural, creative and co-curricular activities for students in Patna.'],
  '/school-sports-activities-patna': ['School Sports Activities in Patna', 'Sports and physical development activities at Green Garden Global School, Patna.'],
  '/school-cultural-activities-patna': ['Cultural Activities at School in Patna', 'Dance, music, art and cultural programs for school students in Patna.'],
  '/garden-dance-academy-patna': ['Garden Dance Academy in Patna', 'Dance classes and creative movement training at Garden Dance Academy in Jakariyapur, Patna.'],
  '/play-school-jakariyapur-patna': ['Play School in Jakariyapur, Patna', 'Play, Nursery, LKG and UKG admission at Kids Garden School in Jakariyapur, Patna.'],
  '/about-kids-garden-school': ['About Kids Garden School, Patna', 'Learn about the Kids Garden preschool unit serving Play Group to UKG in Jakariyapur, Patna.'],
  '/classes-kids-garden-school': ['Kids Garden School Classes in Patna', 'Play Group, Nursery, LKG and UKG programs at Kids Garden School, Patna.'],
  '/school-gallery-jakariyapur': ['Green Garden Global School Gallery', 'View campus, classroom, student and event photos from Green Garden Global School, Patna.'],
  '/school-events-patna': ['School Events in Patna', 'Annual function, celebrations and student events at Green Garden Global School.'],
  '/blog': ['School Blog, Patna', 'Education guides, admission information and parenting articles from Green Garden Global School.'],
  '/school-admission-faq-patna': ['School Admission FAQs, Patna', 'Answers to common admission, class, transport and facilities questions in Patna.'],
  '/school-near-pahari-patna': ['CBSE School Near Pahari, Patna', 'Green Garden Global School is a convenient CBSE school for families near Pahari, Patna.'],
  '/school-near-rohani-nagar-patna': ['School Near Rohani Nagar, Patna', 'Find Play Group to Class X education near Rohani Nagar and Jakariyapur, Patna.'],
  '/school-near-ashok-chak-patna': ['School Near Ashok Chak, Patna', 'CBSE school admission and campus information for families near Ashok Chak, Patna.'],
  '/school-near-nandlal-chhapra-patna': ['CBSE School Near Nandlal Chhapra, Patna', 'A convenient school option near Nandlal Chhapra, Patna, for CBSE and preschool education.'],
  '/school-near-samptatchak-patna': ['School Near Samptatchak, Patna', 'Green Garden Global School near Samptatchak provides preschool and CBSE education in Patna.'],
  '/school-near-agamkuan-patna': ['School Near Agamkuan, Patna', 'CBSE and play school admission near Agamkuan, Patna, at Hanuman Chowk, Jakariyapur.'],
  '/contact-green-garden-global-school': ['Contact Green Garden Global School, Patna', 'Contact Green Garden Global School for admission, location and WhatsApp enquiry in Jakariyapur, Patna.'],
};

function setMeta(name, content) {
  let element = document.head.querySelector(`meta[name="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('name', name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setProperty(property, content) {
  let element = document.head.querySelector(`meta[property="${property}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('property', property);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const [pageTitle, description] =
      SEO_DATA[pathname] ||
      ['Green Garden Global School, Patna', 'CBSE school and preschool admission at Hanuman Chowk, Jakariyapur, Patna, Bihar.'];

    const title = `${pageTitle} | ${BASE_TITLE}`;
    const canonical = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;

    document.title = title;
    setMeta('description', description);
    setMeta('keywords', PATNA_SEARCH_KEYWORDS.join(', '));
    setMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setProperty('og:title', title);
    setProperty('og:description', description);
    setProperty('og:url', canonical);
    setProperty('og:image', `${window.location.origin}/images/hero-campus.jpg`);
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    let schema = document.head.querySelector('script[type="application/ld+json"][data-site-schema]');
    if (!schema) {
      schema = document.createElement('script');
      schema.setAttribute('type', 'application/ld+json');
      schema.setAttribute('data-site-schema', 'true');
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'School',
      name: SCHOOL_INFO.shortName,
      url: window.location.origin,
      telephone: `+91-${SCHOOL_INFO.phonePrimary}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hanuman Chowk, Near Patliputra Marble, Jakariyapur',
        addressLocality: 'Patna',
        addressRegion: 'Bihar',
        postalCode: '800007',
        addressCountry: 'IN',
      },
      areaServed: ['Patna', 'Jakariyapur', 'Samptatchak', 'Agamkuan', 'Pahari', 'Rohani Nagar', 'Ashok Chak', 'Nandlal Chhapra'],
    });
  }, [pathname]);

  return null;
}
