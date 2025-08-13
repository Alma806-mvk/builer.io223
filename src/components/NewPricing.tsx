import React, { useState } from 'react';

// Isolated styling to prevent app design system overrides
const pricingPageStyles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem'
  },
  section: {
    padding: '4rem 0'
  },
  sectionLarge: {
    padding: '6rem 0'
  },
  title: {
    fontSize: 'clamp(2.5rem, 5vw, 3rem)',
    fontWeight: '600',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    color: 'hsl(210, 40%, 98%)',
    textAlign: 'center' as const,
    fontFamily: '"Space Grotesk", Inter, system-ui, sans-serif'
  },
  subtitle: {
    color: 'hsl(215, 20.2%, 65.1%)',
    fontSize: '1.125rem',
    lineHeight: '1.6',
    textAlign: 'center' as const,
    maxWidth: '32rem',
    margin: '1rem auto 0'
  },
  billingToggle: {
    display: 'inline-flex',
    borderRadius: '0.375rem',
    backgroundColor: 'hsl(217.2, 32.6%, 17.5%)',
    padding: '0.25rem',
    marginTop: '1.5rem'
  },
  billingButton: {
    paddingLeft: '0.75rem',
    paddingRight: '0.75rem',
    paddingTop: '0.375rem',
    paddingBottom: '0.375rem',
    fontSize: '0.875rem',
    borderRadius: '0.125rem',
    transition: 'all 0.2s',
    cursor: 'pointer',
    border: 'none'
  },
  grid: {
    display: 'grid',
    gap: '1.5rem',
    gridTemplateColumns: '1fr',
    '@media (min-width: 768px)': {
      gridTemplateColumns: 'repeat(3, 1fr)'
    }
  },
  card: {
    display: 'flex',
    flexDirection: 'column' as const,
    borderRadius: '0.75rem',
    border: '1px solid hsl(217.2, 32.6%, 17.5%)',
    backgroundColor: 'hsl(222.2, 84%, 4.9%)',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    position: 'relative' as const,
    transition: 'transform 0.2s'
  },
  cardPopular: {
    border: '2px solid hsl(266, 85%, 60%)',
    boxShadow: '0 0 20px hsl(266, 85%, 60% / 0.3)'
  },
  cardHeader: {
    padding: '2rem 2rem 1rem 2rem'
  },
  cardContent: {
    padding: '0 2rem 2rem 2rem',
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const
  },
  cardTitle: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: '0.5rem'
  },
  planName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'hsl(210, 40%, 98%)'
  },
  price: {
    fontSize: '1.125rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem'
  },
  priceNumber: {
    color: 'hsl(210, 40%, 98%)',
    fontWeight: '600'
  },
  priceUnit: {
    color: 'hsl(215, 20.2%, 65.1%)',
    fontSize: '1rem'
  },
  description: {
    fontSize: '0.875rem',
    color: 'hsl(215, 20.2%, 65.1%)',
    lineHeight: '1.5'
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: '1.5rem 0',
    flex: 1
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
    fontSize: '0.875rem'
  },
  checkIcon: {
    width: '1rem',
    height: '1rem',
    color: 'hsl(210, 40%, 98%)'
  },
  xIcon: {
    width: '1rem',
    height: '1rem',
    color: 'hsl(215, 20.2%, 65.1%)'
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '3rem',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    fontWeight: '500',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'opacity 0.2s',
    marginTop: 'auto'
  },
  buttonPrimary: {
    background: 'linear-gradient(135deg, hsl(266, 85%, 60%), hsl(188, 92%, 55%))',
    color: 'hsl(0, 0%, 100%)'
  },
  buttonSecondary: {
    border: '1px solid hsl(217.2, 32.6%, 17.5%)',
    backgroundColor: 'transparent',
    color: 'hsl(210, 40%, 98%)'
  },
  popularBadge: {
    position: 'absolute' as const,
    top: '-0.75rem',
    left: '1rem',
    borderRadius: '9999px',
    paddingLeft: '0.75rem',
    paddingRight: '0.75rem',
    paddingTop: '0.25rem',
    paddingBottom: '0.25rem',
    fontSize: '0.75rem',
    background: 'linear-gradient(135deg, hsl(266, 85%, 60%), hsl(188, 92%, 55%))',
    color: 'hsl(210, 40%, 98%)',
    fontWeight: '500',
    boxShadow: '0 0 10px hsl(266, 85%, 60% / 0.5)'
  }
};

const features = [
  "Studio Hub",
  "Generator", 
  "Canvas",
  "AI Assistant",
  "Trends (Opportunity Engine)",
  "YT Analysis",
  "Strategy Planner",
  "Calendar",
  "History",
  "Pro Templates",
  "Priority Support",
  "Team Collaboration",
];

const planMatrix: Record<string, boolean[]> = {
  Free:             [true, true, true, true, false, false, false, true, true, false, false, false],
  "Creator Pro":   [true, true, true, true, true, true, true, true, true, true, true, false],
  "Agency Pro":    [true, true, true, true, true, true, true, true, true, true, true, true],
};

const CheckIcon = () => (
  <svg style={pricingPageStyles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const XIcon = () => (
  <svg style={pricingPageStyles.xIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const NewPricing = ({ onStartFree }: { onStartFree: () => void }) => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const discount = 0.2;
  const pro = 29;
  const agency = 79;
  const display = (base: number) => billing === 'monthly' ? base : Math.round(base * (1 - discount));
  const annual = (base: number) => Math.round(base * 12 * (1 - discount));

  const FeatureRow = ({ label, included }: { label: string; included: boolean }) => (
    <li style={pricingPageStyles.featureItem}>
      {included ? <CheckIcon /> : <XIcon />}
      <span style={{ color: included ? 'hsl(210, 40%, 98%)' : 'hsl(215, 20.2%, 65.1%)' }}>
        {label}
      </span>
    </li>
  );

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'hsl(222.2, 84%, 4.9%)',
      color: 'hsl(210, 40%, 98%)',
      paddingTop: '5rem' // Account for navbar
    }}>
      <header style={{
        ...pricingPageStyles.container,
        ...pricingPageStyles.sectionLarge,
        textAlign: 'center'
      }}>
        <h1 style={pricingPageStyles.title}>Pricing that scales with you</h1>
        <p style={pricingPageStyles.subtitle}>
          Transparent tiers. Powerful features. No surprises.
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <div style={pricingPageStyles.billingToggle}>
            <button 
              onClick={() => setBilling('monthly')}
              style={{
                ...pricingPageStyles.billingButton,
                backgroundColor: billing === 'monthly' ? 'hsl(222.2, 84%, 4.9%)' : 'transparent',
                color: billing === 'monthly' ? 'hsl(210, 40%, 98%)' : 'hsl(215, 20.2%, 65.1%)',
                boxShadow: billing === 'monthly' ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none'
              }}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBilling('yearly')}
              style={{
                ...pricingPageStyles.billingButton,
                backgroundColor: billing === 'yearly' ? 'hsl(266, 85%, 60%)' : 'transparent',
                color: billing === 'yearly' ? 'hsl(0, 0%, 100%)' : 'hsl(215, 20.2%, 65.1%)',
                boxShadow: billing === 'yearly' ? '0 0 10px hsl(266, 85%, 60% / 0.5)' : 'none'
              }}
            >
              Yearly <span style={{ marginLeft: '0.25rem', fontSize: '0.75rem' }}>(Save 20%)</span>
            </button>
          </div>
        </div>
      </header>

      <section style={{ ...pricingPageStyles.container, paddingBottom: '5rem' }}>
        <div style={{
          display: 'grid',
          gap: '1.5rem',
          gridTemplateColumns: window.innerWidth >= 768 ? 'repeat(3, 1fr)' : '1fr'
        }}>
          {/* Free Plan */}
          <div style={pricingPageStyles.card}>
            <div style={pricingPageStyles.cardHeader}>
              <div style={pricingPageStyles.cardTitle}>
                <span style={pricingPageStyles.planName}>Free — Starter Kit</span>
                <div style={pricingPageStyles.price}>
                  <span style={pricingPageStyles.priceNumber}>$0</span>
                  <span style={pricingPageStyles.priceUnit}>/mo</span>
                </div>
              </div>
              <p style={pricingPageStyles.description}>
                25 monthly generations. Core AI tools, basic project management, Canvas & History.
              </p>
            </div>
            <div style={pricingPageStyles.cardContent}>
              <ul style={pricingPageStyles.featureList}>
                {features.map((f, i) => (
                  <FeatureRow key={i} label={f} included={planMatrix["Free"][i]} />
                ))}
              </ul>
              <button 
                onClick={onStartFree}
                style={{
                  ...pricingPageStyles.button,
                  ...pricingPageStyles.buttonSecondary
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'hsl(217.2, 32.6%, 17.5%)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                Get started
              </button>
            </div>
          </div>

          {/* Creator Pro Plan */}
          <div style={{
            ...pricingPageStyles.card,
            ...pricingPageStyles.cardPopular
          }}>
            <div style={pricingPageStyles.popularBadge}>Most Popular</div>
            <div style={pricingPageStyles.cardHeader}>
              <div style={pricingPageStyles.cardTitle}>
                <span style={pricingPageStyles.planName}>Creator Pro — Growth Engine</span>
                <div style={pricingPageStyles.price}>
                  <span style={pricingPageStyles.priceNumber}>${display(pro)}</span>
                  <span style={pricingPageStyles.priceUnit}>/mo</span>
                  {billing === 'yearly' && (
                    <span style={{
                      marginLeft: '0.5rem',
                      fontSize: '0.75rem',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '9999px',
                      backgroundColor: 'hsl(266, 85%, 60% / 0.1)',
                      color: 'hsl(266, 85%, 60%)',
                      border: '1px solid hsl(266, 85%, 60% / 0.2)'
                    }}>Save 20%</span>
                  )}
                </div>
              </div>
              <p style={pricingPageStyles.description}>
                250 monthly generations, all Pro templates, YT Analysis & Trends, priority support.
              </p>
              {billing === 'yearly' && (
                <p style={{ ...pricingPageStyles.description, marginTop: '0.25rem' }}>
                  Billed annually ${annual(pro)} (save 20%)
                </p>
              )}
            </div>
            <div style={pricingPageStyles.cardContent}>
              <ul style={pricingPageStyles.featureList}>
                {features.map((f, i) => (
                  <FeatureRow key={i} label={f} included={planMatrix["Creator Pro"][i]} />
                ))}
              </ul>
              <button 
                onClick={onStartFree}
                style={{
                  ...pricingPageStyles.button,
                  ...pricingPageStyles.buttonPrimary
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                Start Pro
              </button>
            </div>
          </div>

          {/* Agency Pro Plan */}
          <div style={pricingPageStyles.card}>
            <div style={pricingPageStyles.cardHeader}>
              <div style={pricingPageStyles.cardTitle}>
                <span style={pricingPageStyles.planName}>Agency Pro — Command Center</span>
                <div style={pricingPageStyles.price}>
                  <span style={pricingPageStyles.priceNumber}>${display(agency)}</span>
                  <span style={pricingPageStyles.priceUnit}>/mo</span>
                  {billing === 'yearly' && (
                    <span style={{
                      marginLeft: '0.5rem',
                      fontSize: '0.75rem',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '9999px',
                      backgroundColor: 'hsl(266, 85%, 60% / 0.1)',
                      color: 'hsl(266, 85%, 60%)',
                      border: '1px solid hsl(266, 85%, 60% / 0.2)'
                    }}>Save 20%</span>
                  )}
                </div>
              </div>
              <p style={pricingPageStyles.description}>
                1,000 monthly generations, team collaboration, all Ultimate enterprise templates.
              </p>
              {billing === 'yearly' && (
                <p style={{ ...pricingPageStyles.description, marginTop: '0.25rem' }}>
                  Billed annually ${annual(agency)} (save 20%)
                </p>
              )}
            </div>
            <div style={pricingPageStyles.cardContent}>
              <ul style={pricingPageStyles.featureList}>
                {features.map((f, i) => (
                  <FeatureRow 
                    key={i} 
                    label={f === "Pro Templates" ? "Ultimate templates" : f} 
                    included={planMatrix["Agency Pro"][i]} 
                  />
                ))}
              </ul>
              <button 
                onClick={onStartFree}
                style={{
                  ...pricingPageStyles.button,
                  ...pricingPageStyles.buttonSecondary
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'hsl(217.2, 32.6%, 17.5%)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                Scale with Agency Pro
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewPricing;
