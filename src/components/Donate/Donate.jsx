import './Donate.css'

export default function Donate() {
  return (
    <section className="donate-section" id="donate" aria-labelledby="donate-heading">
      <div className="donate-inner container">
        
        {/* Header */}
        <div className="donate-header">
          <p className="section-eyebrow">Contribute</p>
          <h2 className="donate-heading" id="donate-heading">
            Support the Campaign
          </h2>
          <p className="donate-subhead">
            Your contribution helps us reach more voters and spread the message
            of fair, impartial justice for everyone.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="donate-content">
          
          {/* Act Blue Column */}
          <div className="donate-method">
            <h3 className="donate-method-title">Online Contribution</h3>
            <p className="donate-method-desc">
              Contribute securely through Act Blue, our trusted online fundraising platform.
            </p>
            <a
              href="https://secure.actblue.com/donate/brandonoliverforjudge"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary donate-btn"
            >
              Donate via Act Blue
            </a>
          </div>

          {/* Direct Mail Column */}
          <div className="donate-method">
            <h3 className="donate-method-title">Direct Contribution</h3>
            <p className="donate-method-desc">
              Send your contribution by mail to:
            </p>
            <div className="donate-address">
              <p><strong>Steve Vacco, Treasurer</strong></p>
              <p>Oliver for Judge</p>
              <p>1059 Gulf Rd.</p>
              <p>Elyria, OH 44035</p>
            </div>
          </div>

        </div>

        {/* Campaign Contribution Limits */}
        <div className="donation-limits">
          <h3 className="limits-title">Campaign Contribution Limits</h3>
          <div className="limits-content">
            <div className="limit-item">
              <span className="limit-label">Individual:</span>
              <span className="limit-amount">$800</span>
            </div>
            <div className="limit-item">
              <span className="limit-label">Organization:</span>
              <span className="limit-amount">$5,000</span>
            </div>
            <div className="limit-note">
              <p><strong>No corporate checks please</strong></p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="donate-disclaimer">
          Paid for by Oliver for Judge
        </p>

      </div>
    </section>
  )
}
