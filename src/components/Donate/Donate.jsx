import "./Donate.css";
import donateQr from "../../assets/donate-qr.png";

export default function Donate() {
  return (
    <section
      className="donate-section"
      id="donate"
      aria-labelledby="donate-heading"
    >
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

        {/* Three-column row */}
        <div className="donate-grid">
          {/* ── Online ── */}
          <div className="donate-card">
            <div className="donate-card-label">Online</div>
            <h3 className="donate-card-title">Contribute via Act Blue</h3>
            <p className="donate-card-desc">
              Secure online donations processed through Act Blue, our trusted
              fundraising platform.
            </p>
            <div className="donate-online-row">
              <a
                href="https://secure.actblue.com/donate/brandonoliverforjudge"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary donate-btn"
              >
                Donate Now
              </a>
              <div className="donate-qr-wrap">
                <img
                  src={donateQr}
                  alt="QR code — scan to donate via Act Blue"
                  className="donate-qr-img"
                />
                <span className="donate-qr-caption">Scan to donate</span>
              </div>
            </div>
          </div>

          {/* ── Mail ── */}
          <div className="donate-card">
            <div className="donate-card-label">By Mail</div>
            <h3 className="donate-card-title">Send a Check</h3>
            <p className="donate-card-desc">
              Make checks payable to <strong>Oliver for Judge</strong> and mail
              to:
            </p>
            <address className="donate-address">
              <strong>Steve Vacco, Treasurer</strong>
              <br />
              Oliver for Judge
              <br />
              1059 Gulf Rd.
              <br />
              Elyria, OH 44035
            </address>
            <p className="donate-no-corp">No corporate checks, please.</p>
          </div>

          {/* ── Limits ── */}
          <div className="donate-card donate-card--limits">
            <div className="donate-card-label">Legal Limits</div>
            <h3 className="donate-card-title">Contribution Limits</h3>
            <div className="limits-row">
              <div className="limit-block">
                <span className="limit-amount">$800</span>
                <span className="limit-label">Individual</span>
              </div>
              <div className="limits-divider" />
              <div className="limit-block">
                <span className="limit-amount">$5,000</span>
                <span className="limit-label">Organization*</span>
              </div>
            </div>
            <p className="limits-note">
              Contributions are limited by Ohio campaign finance law. All
              donations are publicly reported.
            </p>
            <p className="limits-footnote">
              * &ldquo;Organization&rdquo; includes Partnership, LLCs,
              Associations, Professional Association, and Law Firms.{" "}
              <span className="limits-cite">O.A.C. 111:2-4-20(F)(2)</span>
            </p>
          </div>
        </div>

        <p className="donate-disclaimer">Paid for by Oliver for Judge</p>
      </div>
    </section>
  );
}
