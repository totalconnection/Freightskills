import { checkoutCatalog, money } from '@/lib/commerce-catalog';

const productDetails = {
  'quote-workshop': {
    path: '/quote-mastery',
    image: '/images/programs/quote-product.webp',
    imageAlt:
      'Illustrative digital Quote Workshop package shown on a laptop and tablet with a carrier outreach resource',
    category: 'PRICING & CUSTOMER QUOTES',
    headline: 'Know what goes into the number you send.',
    description:
      'Work through a shipment with Luis, from the details you collect to the price you present. Then use the included tools on your next quote.',
    format: '94-minute recorded masterclass',
    includes: [
      'Freight quote calculator and saved quote tracker',
      'Carrier outreach scripts and customer quote PDFs',
      'A repeatable process for comparing costs and setting your price',
    ],
  },
  'drayage-workshop': {
    path: '/drayage-mastery',
    image: '/images/programs/drayage-product.webp',
    imageAlt:
      'Illustrative digital Drayage Workshop package shown on a laptop and tablet with a container move checklist',
    category: 'CONTAINERS & DRAYAGE OPERATIONS',
    headline: 'Understand the move. Account for the handoffs.',
    description:
      'Learn what to confirm before a container moves, which charges to check, and how to keep the details organized through empty return.',
    format: '3 recordings · over 4 hours of training',
    includes: [
      'Dedicated drayage quote calculator',
      'Printable container move checklist',
      'Training on container moves, costs, and operating handoffs',
    ],
  },
};

export function HomeTraining() {
  return (
    <section
      className="gh-training gh-light gh-shop"
      id="learn"
      aria-labelledby="training-title"
    >
      <div className="gh-shop-heading">
        <div>
          <p className="gh-eyebrow">SHOP FREIGHTSKILLS TRAINING</p>
          <h2 id="training-title">
            Learn the process.
            <br />
            <span>Get the tools to use it.</span>
          </h2>
        </div>
        <p>
          Buy a focused workshop for the job in front of you, or join the
          Academy for the broader learning path. Every option includes online
          training and practical tools.
        </p>
      </div>
      <div className="gh-product-list">
        {checkoutCatalog().map((product) => {
          const detail = productDetails[product.id];
          return (
            <article
              className={'gh-product gh-product-' + product.theme}
              key={product.id}
              aria-labelledby={product.id + '-title'}
            >
              <div className="gh-product-media">
                <span className="gh-product-label">
                  ONLINE WORKSHOP + WORKING TOOLS
                </span>
                <a href={detail.path} aria-label={'Explore ' + product.name}>
                  <img
                    src={detail.image}
                    alt={detail.imageAlt}
                    width="1365"
                    height="1024"
                    loading="lazy"
                  />
                </a>
                <p className="gh-product-format">
                  <span aria-hidden="true">▶</span> {detail.format}
                </p>
              </div>
              <div className="gh-product-copy">
                <p className="gh-eyebrow">{detail.category}</p>
                <h3 id={product.id + '-title'}>{product.name}</h3>
                <p className="gh-product-promise">{detail.headline}</p>
                <p className="gh-product-description">{detail.description}</p>
                <ul className="gh-product-includes">
                  {detail.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="gh-product-purchase">
                  <div className="gh-product-price">
                    <strong>{money(product.unitAmount)}</strong>
                    <span>USD · one-time purchase</span>
                  </div>
                  <a
                    className="gh-button gh-gold"
                    href={'/checkout?product=' + product.id}
                  >
                    Buy {product.name}
                  </a>
                </div>
                <a className="gh-product-details" href={detail.path}>
                  See the lessons &amp; everything included
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <article
        className="gh-academy-offer"
        aria-labelledby="academy-product-title"
      >
        <div className="gh-academy-offer-copy">
          <p className="gh-eyebrow">WANT THE BROADER LEARNING PATH?</p>
          <h3 id="academy-product-title">Freightskills Academy</h3>
          <p>
            Connect sales, quoting, and operations in one program, with paths
            for freight agents and brokerage owners.
          </p>
          <ul>
            <li>Both $149 workshops included</li>
            <li>Six months of twice-monthly live group Q&amp;A with Luis</li>
            <li>Academy curriculum, working resources, and course updates</li>
          </ul>
        </div>
        <div className="gh-academy-purchase">
          <div className="gh-product-price">
            <strong>$625</strong>
            <span>USD · one-time enrollment</span>
          </div>
          <a className="gh-button" href="/academy#enrollment">
            Explore Academy enrollment
          </a>
          <p>
            Review current lesson availability and the release schedule before
            enrolling.
          </p>
        </div>
      </article>
      <div className="gh-shop-footnote">
        <p>
          Digital training and tools. Product visuals are illustrative.
          Applicable taxes are shown at checkout.{' '}
          <a href="/purchase-terms">View purchase and access terms.</a>
        </p>
        <a href="/trainings">Compare all training options</a>
      </div>
    </section>
  );
}
