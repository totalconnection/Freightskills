'use client';
import { useState } from 'react';
import { CookieSettingsButton } from './privacy-controls';
export function GrowthHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="growth-home">
      <header>
        <a
          href="/"
          aria-label="Freightskills home"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/brand/growth-logo.svg" alt="Freightskills" width="196" />
        </a>
        <nav
          className={menuOpen ? 'gh-open' : undefined}
          id="growth-navigation"
          aria-label="Main navigation"
        >
          <a href="#approach" onClick={() => setMenuOpen(false)}>
            Our approach
          </a>
          <a href="#offerings" onClick={() => setMenuOpen(false)}>
            Work with us
          </a>
          <a href="#learn" onClick={() => setMenuOpen(false)}>
            Training
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About Luis
          </a>
        </nav>
        <a
          className="gh-login"
          href="https://members.freightskills.com/login"
          onClick={() => setMenuOpen(false)}
        >
          Member login
        </a>
        <button
          className="gh-menu"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          type="button"
          aria-controls="growth-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu
        </button>
      </header>
      <main id="main">
        <section className="gh-hero">
          <div className="gh-hero-copy">
            <p className="gh-eyebrow">
              FREIGHT KNOWLEDGE. BETTER SYSTEMS. REAL SUPPORT.
            </p>
            <h1>
              Build a stronger
              <br />
              freight business.
              <br />
              <em>
                From knowledge
                <br />
                to execution.
              </em>
            </h1>
            <p className="gh-intro">
              Win business more consistently. Run a stronger operation. Put AI
              to work where it actually helps.
            </p>
            <p className="gh-sub">
              Practical training, done-for-you implementation, and hands-on
              support for freight and logistics companies. Start with what you
              need today.
            </p>
            <div className="gh-actions">
              <a
                className="gh-button gh-gold"
                href="#offerings"
                onClick={() => setMenuOpen(false)}
              >
                Find your starting point
              </a>
              <a
                className="gh-textlink"
                href="#approach"
                onClick={() => setMenuOpen(false)}
              >
                Explore our approach
              </a>
            </div>
          </div>
          <div className="gh-hero-image">
            <img
              src="/brand/growth-luis.webp"
              alt="Luis Uribe, founder of Freightskills"
            />
            <div className="gh-portrait-caption">
              <span>IN YOUR CORNER</span>
              <strong>Luis Uribe</strong>
              <p>Founder & instructor, Freightskills</p>
            </div>
            <div className="gh-image-tag">
              The knowledge. The systems.
              <br />
              The help to put them to work.
            </div>
          </div>
        </section>
        <div className="gh-audience">
          <span>BUILT FOR THE BUSINESS OF FREIGHT</span>
          <p>Brokers & agents</p>
          <p>Carriers</p>
          <p>Logistics teams</p>
        </div>
        <section className="gh-light gh-intro-section" id="approach">
          <p className="gh-eyebrow">ONE CONNECTED APPROACH</p>
          <div className="gh-split">
            <h2>
              Knowing what to do
              <br />
              is a start.
              <br />
              <span>
                Making it happen
                <br />
                is the work.
              </span>
            </h2>
            <div>
              <p className="gh-large">
                You might need to get better at finding shippers. You might have
                a team that needs a process. Or you might be spending half the
                day on work that a system could handle.
              </p>
              <p>
                We start there. With the work in front of you, the tools you
                already use, and the next thing your business needs to get
                right.
              </p>
              <p>
                Freightskills brings freight education, repeatable processes,
                and practical AI implementation together—so learning something
                and putting it to work are part of the same conversation.
              </p>
            </div>
          </div>
          <div className="gh-pillars">
            <article>
              <span>SALES</span>
              <h3>
                Build a process
                <br />
                you can repeat.
              </h3>
              <p>
                Know who to approach, prepare for the conversation, and follow
                up with a clear next step.
              </p>
            </article>
            <article>
              <span>OPERATIONS</span>
              <h3>
                Get good at the work.
                <br />
                Then build on it.
              </h3>
              <p>
                Strengthen quoting and execution. Develop the knowledge to
                evaluate additional freight modes.
              </p>
            </article>
            <article>
              <span>AI & SYSTEMS</span>
              <h3>
                Give repetitive work
                <br />a better home.
              </h3>
              <p>
                Connect your tools and procedures so your team can spend more
                time with prospects and customers.
              </p>
            </article>
          </div>
        </section>
        <section className="gh-offer-section" id="offerings">
          <div className="gh-section-head">
            <div>
              <p className="gh-eyebrow">MEET YOUR BUSINESS WHERE IT IS</p>
              <h2>
                The right help.
                <br />
                <em>At the right stage.</em>
              </h2>
            </div>
            <p>
              You don’t have to start over.
              <br />
              Choose the level of support that moves you forward.
            </p>
          </div>
          <div className="gh-offers">
            <article className="gh-offer">
              <p className="gh-eyebrow">DO IT YOURSELF</p>
              <h3>Learn the work.</h3>
              <p>
                For people who want the knowledge, tools, and a clear process
                they can put into practice themselves.
              </p>
              <ul>
                <li>Academy training and focused workshops</li>
                <li>Freight sales and operations methodology</li>
                <li>Practical resources and working tools</li>
              </ul>
              <a
                className="gh-button gh-outline"
                href="#learn"
                onClick={() => setMenuOpen(false)}
              >
                Explore the training
              </a>
              <span className="gh-fit">YOUR PACE. YOUR NEXT STEP.</span>
            </article>
            <article className="gh-offer gh-featured">
              <p className="gh-eyebrow">DONE FOR YOU</p>
              <h3>Get it built.</h3>
              <p>
                For businesses ready to turn a manual process into a working
                system—with the setup handled for them.
              </p>
              <ul>
                <li>Process and workflow assessment</li>
                <li>AI assistants configured for agreed tasks</li>
                <li>Supported integrations, testing, and training</li>
              </ul>
              <a
                className="gh-button gh-gold"
                href="mailto:luis@freightskills.com?subject=Freightskills%20implementation%20inquiry"
                onClick={() => setMenuOpen(false)}
              >
                Email us about implementation
              </a>
              <span className="gh-fit">YOUR PROCESS. BUILT TO WORK.</span>
            </article>
            <article className="gh-offer">
              <p className="gh-eyebrow">DONE WITH YOU</p>
              <h3>Keep improving.</h3>
              <p>
                For teams that want a partner to help maintain their systems,
                develop skills, and adjust as the business changes.
              </p>
              <ul>
                <li>Coaching around real business situations</li>
                <li>Workflow reviews and agreed maintenance</li>
                <li>Team adoption and ongoing improvements</li>
              </ul>
              <a
                className="gh-button gh-outline"
                href="mailto:luis@freightskills.com?subject=Freightskills%20ongoing%20support"
                onClick={() => setMenuOpen(false)}
              >
                Email us about ongoing support
              </a>
              <span className="gh-fit">YOUR TEAM. WITH SUPPORT.</span>
            </article>
          </div>
          <p className="gh-connected">
            Start with a course. Bring us in to build. Keep us involved as you
            grow. <strong>The support can change with you.</strong>
          </p>
        </section>
        <section className="gh-light gh-work-section" id="what-we-build">
          <div className="gh-section-head">
            <div>
              <p className="gh-eyebrow">WHAT WE CAN BUILD FOR YOUR BROKERAGE</p>
              <h2>
                Real work.
                <br />
                <span>Practical automation.</span>
              </h2>
            </div>
            <p>
              Think about the tasks your people repeat every day. We build
              assistants around those tasks, your procedures, and the tools your
              team uses.
            </p>
          </div>
          <div className="gh-automation-grid">
            <article className="gh-automation-card">
              <p className="gh-eyebrow">SHIPMENT VISIBILITY</p>
              <h3>Tracking agent</h3>
              <p className="gh-automation-lead">
                Keep track of the load without chasing every update.
              </p>
              <p>
                Bring together available shipment updates, flag a missed
                check-in, and prepare a customer status message.
              </p>
              <div className="gh-example-box">
                <strong>A DAY-TO-DAY EXAMPLE</strong>
                <p>
                  A delivery update is overdue. The agent flags it for the load
                  owner and drafts a check-in using the last confirmed
                  information.
                </p>
              </div>
              <details>
                <summary>Where your people stay involved</summary>
                <p>
                  Your team confirms exceptions, talks to the carrier, and makes
                  service decisions.
                </p>
              </details>
            </article>
            <article className="gh-automation-card">
              <p className="gh-eyebrow">INBOX & COMMUNICATION</p>
              <h3>Email manager</h3>
              <p className="gh-automation-lead">
                Give every important email a next step.
              </p>
              <p>
                Sort quote requests, shipment updates, documents, and customer
                questions. Route them to the right person and prepare replies.
              </p>
              <div className="gh-example-box">
                <strong>A DAY-TO-DAY EXAMPLE</strong>
                <p>
                  A shipper emails a quote request with no pickup date. The
                  assistant identifies what is missing and prepares a reply for
                  review.
                </p>
              </div>
              <details>
                <summary>Where your people stay involved</summary>
                <p>
                  Your team approves sensitive replies and handles negotiations
                  and relationships.
                </p>
              </details>
            </article>
            <article className="gh-automation-card">
              <p className="gh-eyebrow">FREIGHT KNOWLEDGE</p>
              <h3>Mode experts</h3>
              <p className="gh-automation-lead">
                Put practical freight knowledge within reach.
              </p>
              <p>
                Build internal assistants around your approved training and
                procedures for LTL, truckload, drayage, and other agreed modes.
              </p>
              <div className="gh-example-box">
                <strong>A DAY-TO-DAY EXAMPLE</strong>
                <p>
                  A rep receives their first drayage request. The assistant
                  walks through the details to collect, charges to check, and
                  questions to ask.
                </p>
              </div>
              <details>
                <summary>Where your people stay involved</summary>
                <p>
                  Your experienced people verify requirements, approve quotes,
                  and handle unfamiliar situations.
                </p>
              </details>
            </article>
            <article className="gh-automation-card">
              <p className="gh-eyebrow">CARRIER OVERSIGHT</p>
              <h3>Carrier compliance monitoring</h3>
              <p className="gh-automation-lead">
                Help your team spot what needs a closer look.
              </p>
              <p>
                Track document expirations and changes from connected,
                authorized carrier-data sources. Organize exceptions for review.
              </p>
              <div className="gh-example-box">
                <strong>A DAY-TO-DAY EXAMPLE</strong>
                <p>
                  An insurance document is approaching expiration, or a
                  connected source reports a status change. The system flags the
                  carrier and creates a review task.
                </p>
              </div>
              <details>
                <summary>Where your people stay involved</summary>
                <p>
                  Your team verifies current information and decides whether to
                  approve or use a carrier. Monitoring does not guarantee
                  carrier safety.
                </p>
              </details>
            </article>
            <article className="gh-automation-card">
              <p className="gh-eyebrow">SALES & FOLLOW-UP</p>
              <h3>Sales coordinator</h3>
              <p className="gh-automation-lead">
                Keep good opportunities from going quiet.
              </p>
              <p>
                Prepare prospect briefs, organize call notes, draft follow-ups,
                and surface opportunities without a next step.
              </p>
              <div className="gh-example-box">
                <strong>A DAY-TO-DAY EXAMPLE</strong>
                <p>
                  A prospect asked for another conversation next month. The
                  assistant brings it back to the rep with the previous notes
                  and a draft follow-up.
                </p>
              </div>
              <details>
                <summary>Where your people stay involved</summary>
                <p>
                  Your reps choose who to pursue, make the calls, and build the
                  relationship.
                </p>
              </details>
            </article>
            <article className="gh-automation-card">
              <p className="gh-eyebrow">DOCUMENTS & BILLING HANDOFF</p>
              <h3>Document coordinator</h3>
              <p className="gh-automation-lead">
                Move the paperwork along with the freight.
              </p>
              <p>
                Organize received documents, compare them with an agreed
                checklist, and flag missing items before the billing handoff.
              </p>
              <div className="gh-example-box">
                <strong>A DAY-TO-DAY EXAMPLE</strong>
                <p>
                  A load is marked delivered but the proof of delivery is
                  missing. The system adds a collection task and prepares the
                  request.
                </p>
              </div>
              <details>
                <summary>Where your people stay involved</summary>
                <p>
                  Your team checks the documents, resolves discrepancies, and
                  approves invoices.
                </p>
              </details>
            </article>
          </div>
          <div className="gh-build-note">
            <strong>Start with the work that slows you down most.</strong>
            <p>
              These are examples of systems we can scope with you—not a bundle
              of six agents included in every engagement. What we build depends
              on your priorities, software access, available data, and agreed
              budget. Updates are only as current as the connected sources.
            </p>
          </div>
        </section>
        <section className="gh-implementation-section" id="how-we-help">
          <div className="gh-section-head">
            <div>
              <p className="gh-eyebrow">YOU DON’T NEED TO BE A TECH PERSON</p>
              <h2>
                We handle the setup.
                <br />
                <em>Your people stay in control.</em>
              </h2>
            </div>
            <p>
              The goal is to give your team more time for customers, decisions,
              and the work that needs their experience. Here’s how we get there
              together.
            </p>
          </div>
          <div className="gh-install-steps">
            <article>
              <span>UNDERSTAND</span>
              <h3>
                Show us how
                <br />
                you work today.
              </h3>
              <p>
                Walk us through a real task: an incoming email, a shipment
                update, or a follow-up. We identify the repeated steps and agree
                on what would make the biggest difference.
              </p>
            </article>
            <article>
              <span>BUILD</span>
              <h3>
                We connect the tools
                <br />
                and set the rules.
              </h3>
              <p>
                With your permission, we connect the agreed systems, add your
                procedures, and configure the assistant. You decide what it can
                see, what it can do, and what needs approval.
              </p>
            </article>
            <article>
              <span>TEST & TRAIN</span>
              <h3>
                Try it together.
                <br />
                Make sure it fits.
              </h3>
              <p>
                We test real examples with your team, including missing
                information and mistakes. Then we show the people using it what
                to check, how to approve work, and how to take over.
              </p>
            </article>
            <article>
              <span>MAINTAIN</span>
              <h3>
                Keep it useful
                <br />
                as things change.
              </h3>
              <p>
                Through the agreed done-with-you support plan, we review issues,
                adjust instructions, and help your team build the habit.
                Maintenance and improvements have a clear scope.
              </p>
            </article>
          </div>
          <div className="gh-people-panel">
            <div>
              <p className="gh-eyebrow">SUPPORT THE PERSON DOING THE JOB</p>
              <h3>
                Your dispatcher still dispatches.
                <br />
                Your salesperson still sells.
              </h3>
              <p>
                The assistant gathers information, prepares work, and draws
                attention to what needs action. Your people bring the judgment,
                relationships, and accountability.
              </p>
            </div>
            <ul>
              <li>
                <strong>You choose the boundaries.</strong> Approvals and access
                are agreed before launch.
              </li>
              <li>
                <strong>There is a clear handoff.</strong> Missing information
                and exceptions go to a named person.
              </li>
              <li>
                <strong>Your team knows how to use it.</strong> Training and
                simple instructions are part of implementation.
              </li>
            </ul>
          </div>
          <div className="gh-install-cta">
            <p>
              Bring us the process that takes too much time.
              <br />
              <strong>We’ll help you work out what to improve first.</strong>
            </p>
            <a
              className="gh-button gh-gold"
              href="mailto:luis@freightskills.com?subject=Freightskills%20implementation%20inquiry"
              onClick={() => setMenuOpen(false)}
            >
              Email us about implementation
            </a>
          </div>
        </section>
        <section className="gh-training gh-light" id="learn">
          <div className="gh-section-head">
            <div>
              <p className="gh-eyebrow">BUILD YOUR KNOWLEDGE</p>
              <h2>
                Pick the skill.
                <br />
                <span>Put it to work.</span>
              </h2>
            </div>
            <a
              className="gh-darklink"
              href="/trainings"
              onClick={() => setMenuOpen(false)}
            >
              View current training
            </a>
          </div>
          <div className="gh-courses">
            <a href="/academy" onClick={() => setMenuOpen(false)}>
              <div className="gh-course-art gh-academy">
                <span>FREIGHTSKILLS</span>
                <strong>
                  THE
                  <br />
                  ACADEMY
                </strong>
                <small>THE CONNECTED LEARNING PATH</small>
              </div>
              <p>COMPREHENSIVE TRAINING</p>
              <h3>Freightskills Academy</h3>
              <span>
                Build your foundation in sales, freight operations, and business
                growth.
              </span>
            </a>
            <a href="/quote-mastery" onClick={() => setMenuOpen(false)}>
              <div className="gh-course-art gh-quote">
                <span>FREIGHTSKILLS WORKSHOPS</span>
                <strong>
                  KNOW
                  <br />
                  YOUR QUOTE.
                </strong>
                <small>FROM SHIPMENT DETAILS TO CUSTOMER PRICE</small>
              </div>
              <p>FOCUSED WORKSHOP</p>
              <h3>Quote Workshop</h3>
              <span>
                Understand the shipment, compare costs, and work through your
                quote.
              </span>
            </a>
            <a href="/drayage-mastery" onClick={() => setMenuOpen(false)}>
              <div className="gh-course-art gh-drayage">
                <span>FREIGHTSKILLS WORKSHOPS</span>
                <strong>
                  KNOW
                  <br />
                  THE MOVE.
                </strong>
                <small>THE DRAYAGE WORKSHOP</small>
              </div>
              <p>FOCUSED WORKSHOP</p>
              <h3>Drayage Workshop</h3>
              <span>
                Get familiar with container moves, drayage costs, and the
                operational handoffs.
              </span>
            </a>
          </div>
        </section>
        <section className="gh-about" id="about">
          <div className="gh-terminal">
            <img
              src="/brand/growth-terminal.webp"
              alt="Freight terminal and transportation equipment"
              loading="lazy"
            />
          </div>
          <div>
            <p className="gh-eyebrow">THE PERSON BEHIND FREIGHTSKILLS</p>
            <h2>
              Let’s make this
              <br />
              <em>practical.</em>
            </h2>
            <p className="gh-large">
              I’m Luis. My approach is to explain the work, show you the
              process, and help you put it into practice.
            </p>
            <p>
              A tool is only useful if you know what you need it to do. That’s
              why we start with the freight business—the customer conversations,
              the shipment details, and the decisions your team makes every day.
            </p>
            <p>Then we bring in the training, systems, and support that fit.</p>
            <a
              className="gh-textlink"
              href="/about"
              onClick={() => setMenuOpen(false)}
            >
              More about Luis
            </a>
          </div>
        </section>
        <section className="gh-faq gh-light">
          <p className="gh-eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</p>
          <h2>Find your fit.</h2>
          <details>
            <summary>Do I need to know anything about AI?</summary>
            <p>
              No. We start with your business process and explain where AI could
              help. For implementation, we agree on the workflow, access,
              approvals, and responsibilities before building.
            </p>
          </details>
          <details>
            <summary>Can I just take a course?</summary>
            <p>
              Yes. DIY training is a standalone option. You can learn and use
              the resources yourself without committing to implementation or
              ongoing support.
            </p>
          </details>
          <details>
            <summary>
              What’s the difference between setup and maintenance?
            </summary>
            <p>
              Setup gets the agreed system configured, tested, and handed over.
              Done-with-you support helps your team use it, review performance,
              and make agreed adjustments over time. Scope and responsibilities
              are set in your proposal.
            </p>
          </details>
          <details>
            <summary>Will you work with the tools we already have?</summary>
            <p>
              That’s the starting point. We check the access and integration
              options first. Any migration, custom development, or extra
              software is discussed before it becomes part of the project.
            </p>
          </details>
          <details>
            <summary>Is this only for new freight brokers?</summary>
            <p>
              No. The level of support depends on the problem you’re solving.
              Training can help you build a foundation; implementation and
              ongoing support can help an existing team improve how it works.
            </p>
          </details>
        </section>
        <section className="gh-closing">
          <p className="gh-eyebrow">START WITH WHERE YOU ARE</p>
          <h2>
            What’s the next thing
            <br />
            your business needs
            <br />
            <em>to get right?</em>
          </h2>
          <a
            className="gh-button gh-gold"
            href="mailto:luis@freightskills.com?subject=Freightskills%20implementation%20inquiry"
            onClick={() => setMenuOpen(false)}
          >
            Email us about implementation
          </a>
          <a href="/resources" onClick={() => setMenuOpen(false)}>
            Start with a free resource
          </a>
        </section>
      </main>
      <footer>
        <img src="/brand/growth-logo.svg" alt="Freightskills" width="180" />
        <p>Freight expertise. Practical AI. A way forward.</p>
        <div>
          <a href="/privacy" onClick={() => setMenuOpen(false)}>
            Privacy
          </a>
          <a href="/terms" onClick={() => setMenuOpen(false)}>
            Terms
          </a>
          <a href="/cookies" onClick={() => setMenuOpen(false)}>
            Cookies
          </a>
          <CookieSettingsButton />
          <a href="/learn" onClick={() => setMenuOpen(false)}>
            Lesson library
          </a>
          <a href="/blog" onClick={() => setMenuOpen(false)}>
            Blog
          </a>
          <a
            href="https://members.freightskills.com/login"
            onClick={() => setMenuOpen(false)}
          >
            Member login
          </a>
        </div>
        <small>
          Education and implementation support. Results depend on your business,
          participation, and circumstances. No customers, revenue, or profit are
          guaranteed.
        </small>
      </footer>
    </div>
  );
}
