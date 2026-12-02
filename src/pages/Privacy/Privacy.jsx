import useSeo from '../../hooks/useSeo';
import './Privacy.css';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy | Brandon Oliver for Judge',
    description:
      'How the Oliver for Judge campaign collects, uses, and protects information submitted through volunteer and event-update forms.',
    path: '/privacy',
  })
  return (
    <div className="privacy-page">
      <div className="privacy-container">
        <h1>Privacy Policy</h1>
        
        <p className="privacy-intro">
          This Privacy Policy governs the manner in which Oliver for Judge collects, uses and maintains 
          personal information collected from users (each, a "User") of this website (the "Site"). 
          This Privacy Policy applies to the Site and all products and services offered by Oliver for Judge 
          by or through the Site.
        </p>

        <section className="privacy-section">
          <h2>Personal identification information</h2>
          <p>
            We may collect personal identification information from Users in a variety of ways, including, 
            but not limited to, when Users visit our Site, register on the Site, subscribe to a newsletter, 
            respond to a survey, fill out a form, and in connection with other activities, services, features 
            or resources we make available on our Site. Users may be asked for, as appropriate, name, email 
            address, mailing address, phone number, mobile number, credit card information, employer, and 
            occupation. Users may, however, visit our Site without submitting such personal information. 
            We will collect personal identification information from Users only to the extent such information 
            is voluntarily submitted to us. Users can always refuse to supply personally identification 
            information, except that it may prevent them from engaging in certain Site related activities.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Non-personal identification information</h2>
          <p>
            We may collect non-personal identification information about Users whenever they interact with 
            our Site. Non-personal identification information may include the browser name, the type of 
            computer and technical information about Users' means of connection to our Site, such as the 
            operating system and the Internet service providers utilized and other similar information.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Web browser cookies</h2>
          <p>
            Our Site may use "cookies" to enhance User experience. A User's web browser places cookies on 
            the User's hard drive for record-keeping purposes and sometimes to track information about that 
            User. A User may choose to set their web browser to refuse cookies, or to alert the User when 
            cookies are being sent. If they do so, note that some parts of the Site may not function properly.
          </p>
        </section>

        <section className="privacy-section">
          <h2>How we use collected information</h2>
          <p>Oliver for Judge collects and uses Users' personal information for the following purposes:</p>
          
          <h3>To personalize User experience</h3>
          <p>
            We may use information in the aggregate to understand how our Users as a group use the services 
            and resources provided on our Site.
          </p>

          <h3>To improve our Site</h3>
          <p>
            We continually strive to improve our Site offerings based on the information and feedback we 
            receive from you.
          </p>

          <h3>To process transactions and provide services</h3>
          <p>
            We may use the information Users provide about themselves when making a donation or volunteering 
            to respond to or provide services that were requested. We do not share this information with 
            outside parties except to the extent necessary to process payments or provide the service.
          </p>

          <h3>To send periodic emails or texts</h3>
          <p>
            If User decides to opt-in to, or not opt-out from, our mailing list, they will receive emails 
            or texts that may include news, updates, requests for donations, campaign information, etc. 
            If at any time the User would like to unsubscribe from receiving future emails or texts, we 
            include unsubscribe instructions at the bottom of each email or the User may contact us via our Site.
          </p>

          <h3>Other uses</h3>
          <p>
            We will share Users' personal information as required by law or in order to support investigations 
            or reports; prevent or take action regarding illegal or disruptive activities; in response to 
            violations of our rules governing the use of the Site; to protect the safety of any person or 
            property; to protect our rights or property; and for other reasons in our reasonable discretion. 
            We may also share Users' personal information with third party service providers who are helping 
            us operate the Site or provide our services to you.
          </p>
        </section>

        <section className="privacy-section">
          <h2>How we protect your information</h2>
          <p>
            We adopt, and we use service providers who have adopted, appropriate data collection, storage 
            and processing practices and security measures to protect against unauthorized access, alteration, 
            disclosure or destruction of your personal information, username, password, transaction information 
            and data stored on our Site.
          </p>
          <p>
            Sensitive and private data exchanged between the Site and its Users happens over a SSL secured 
            communication channel and is encrypted and protected with digital signatures.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Sharing your personal information</h2>
          <p>
            We may disclose or otherwise share Users' personal identification information to third parties 
            in our reasonable discretion for campaign purposes. We may also share generic aggregated 
            demographic information not linked to any personal identification information regarding visitors 
            and Users with our campaign partners and affiliates.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Third party websites</h2>
          <p>
            Users may find advertising or other content on our Site that link to the sites and services of 
            our partners, suppliers, advertisers, sponsors, licensors and other third parties. We do not 
            control the content or links that appear on these sites and are not responsible for the practices 
            employed by websites linked to or from our Site. In addition, these sites or services, including 
            their content and links, may be inaccurate and constantly changing. These sites and services may 
            have their own privacy policies and customer service policies. Browsing and interacting with any 
            other website, including websites which have a link to our Site, is subject to that website's own 
            terms and policies.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Changes to this privacy policy</h2>
          <p>
            Oliver for Judge has the discretion to update this privacy policy at any time. When we do, we 
            will post a notification on the main page of our Site and revise the updated date at the bottom 
            of this page. We encourage Users to frequently check this page for any changes to stay informed 
            about how we are handling the personal information we collect. You acknowledge and agree that it 
            is your responsibility to review this privacy policy periodically and become aware of modifications.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Your acceptance of these terms</h2>
          <p>
            By using this Site, you signify your acceptance of this privacy policy. If you do not agree to 
            this policy, you are not permitted to use our Site. Your continued use of the Site following the 
            posting of changes to this policy will be deemed your acceptance of those changes.
          </p>
        </section>

        <section className="privacy-section">
          <h2>Contacting us</h2>
          <p>
            If you have any questions about this Privacy Policy, the practices of this Site, or your dealings 
            with this Site, including a request to opt-out of our use of your personal information, please 
            contact us at:{' '}
            <a href="mailto:elect@brandonoliverforjudge.com">elect@brandonoliverforjudge.com</a>
          </p>
        </section>

        <p className="privacy-effective-date">
          Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}
