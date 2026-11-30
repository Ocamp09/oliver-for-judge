import { useState } from 'react'
import headshot from '../../assets/headshot.jpg'
import './AboutPage.css'

const EXPERIENCE = [
  `I started my legal career by opening my own practice, Oliver Legal Services LLC. I defended the accused in misdemeanor and felony criminal matters. The practice focused on criminal defense and family law but included many other areas of law. I have represented both tenants and landlords in eviction matters. I have defended small claims, credit card judgments, and foreclosures. I have done work in estate planning, adoption, probate, and have assisted small businesses and non-profit organizations in becoming incorporated.`,

  `After more than 5 years as a solo practitioner, in 2018, I accepted a part-time position with the City of Elyria Law Director's Office. My initial role was prosecuting the traffic, taxation, and housing code dockets. In early 2019, I accepted a full-time position at the Elyria Municipal Court. I was quickly promoted to lead prosecutor in the courtroom of Judge Robert White. I handled thousands of cases each year. Jury trials, bench trials, preliminary hearings on felony arrests, and evidentiary suppression hearings were a regular part of my duties. I also drafted and argued criminal and civil appeals. Among my proudest accomplishments is being a founding team member of the Elyria Municipal Recovery Court—the first municipal recovery court in Lorain County.`,

  `In January of 2023, I accepted the position of Magistrate in the Lorain County Domestic Relations and Juvenile Court with Judge Sherry Glass. My core responsibilities include Child Protective Services cases alleging abuse/neglect/dependency of children and the juvenile custody docket. In addition, I am responsible for domestic violence civil protection orders, juvenile protection orders, custody, child support, and divorce matters. I handle these cases from their initial filing through their trial and decision. I carry an active docket of between 250–300 cases. I have experience hearing hundreds of trial and motion hearings. I have navigated courtroom conduct, objections, rules of evidence, and admissibility. I understand the weight of making difficult decisions. I can proudly say that I have a proven track record of applying fact to law, without the influence of personal opinion. I believe it is more important to be correct than to be right.`,
]

const ACCOUNTABILITY = [
  `I have seen the justice system from nearly every angle. My judicial philosophy revolves around the cornerstone of accountability. In my view, accountability requires that you do what you say you are going to do when you say you are going to do it. One must take responsibility for the shortcomings and outcomes of their decisions and their actions. I would love to say that I have always lived by this creed, and it has provided me a life free of mistakes. The reality is, like so many people I've represented, prosecuted, and presided over, I have a past that includes poor decisions. Personal change happened for me when I was held fully accountable for my conduct. Understanding the impact this change had on my life, I have tried to continue to uphold this standard of accountability throughout my career. I believe it has molded me into a person who can balance empathy for individuals' circumstances while keeping them responsible for their actions.`,

  `Accountability is multifaceted. First, the Court is accountable to the community. As a judicial officer, I take my oath to uphold the Constitution of the United States and Ohio seriously. I believe that the judiciary must be able to issue decisions based only on the applications of facts to the law as written, free from personal or public opinion. I have shown my ability to follow the law without prejudice or influence. I have practiced ethically in defense of others, prosecution of others, and presiding over others.`,

  `Second, I believe that public employees should be held accountable through transparency and public scrutiny. I have been and will always be answerable to the people for my actions, my reasoning, and my decisions. A court must protect victims while also ensuring the rights of the accused, always following the law.`,

  `Third is the accountability of individuals found guilty in the criminal justice system. Individuals are presumed innocent unless proven guilty. Once proven guilty, the defendant must be answerable to the victim and community they have wronged. I believe community service should be used frequently for misdemeanor offenses, requiring those who are takers to give something of value back to their community. There is a time and place for jail. I believe incarceration can be a very useful deterrent for criminal recidivism. It should be used, but it is not a one-size-fits-all solution.`,

  `Specialized dockets, like the Elyria Municipal Recovery Court, allow participants to take the actions to make changes. If there is an outside issue contributing to criminal behavior, then addressing the issue should reduce the likelihood of future crimes. That does not excuse the conduct, but if an individual is willing to address the contributory issues, then I believe they deserve some grace within the justice system.`,

  `Conversely, if guilty individuals are not willing to take the necessary actions to make changes, it cannot be the responsibility of the victims and the community to absorb their consequences. I believe in a court where both outcomes are examples of justice.`,
]

const COMMUNITY = [
  `The Court is a reflection of the community, especially a municipal court. Traffic citations, housing code violations, operating vehicle impaired (OVI), and domestic violence are matters that affect the people in our families and neighborhoods. I think it is important to have a court system that understands these impacts on daily life. One of the ways I have qualified myself to be that person is consistent, ongoing involvement in many areas of our community.`,

  `I understand hard work and sacrifice. A paper route was my first job, followed closely by weekends helping my mother clean doctor's offices. When I started at LCCC in fall of 1996, my mother was also experiencing her first day as a college student. I spent a decade as a landscaper. When I went to law school at 31 years old, nobody in my family had been to graduate school. I learned early that all honest work is honorable.`,

  `I was a teacher for 2 years for Veteran's Upward Bound at Tri-C. This instilled in me a love of teaching that I've carried into my legal career. I am an ongoing volunteer for the 3R program through CMBA, through which I teach constitutional law to high school students. I have been a judge and mentor for students in Lorain County Mock Trial for over a decade. I have presented ongoing education for lawyers in Lorain and Cuyahoga County, and I am a repeat guest lecturer at Akron Law School.`,

  `Giving back is a quality that was instilled in me as a child, and one that I have passed down as a parent. I served as a board member for Road to Hope Recovery Housing from 2013 to 2018. In addition to pro bono work, as a practitioner, I was among the top attorneys taking cases through the Lorain County Modest Means program, offering services at substantially reduced rates for individuals with economic hardship. I also participated with free legal advice clinics in Lorain County put on through Legal Aide.`,

  `In a non-legal capacity, I proudly served 2+ years on the board of directors for Save Our Children, an afterschool program in Elyria. I am an active member of the American Cancer Society's Lorain County Relay for Life team. I started community litter clean ups with my children during COVID, and I was excited to find like-minded individuals when I joined the Clean Up Elyria group. My family and I have also contributed time with other groups, including the Elyria Pioneer Marching Band Boosters, Second Harvest Food Bank, Good Knights, and Operation Giveback.`,

  `Running didn't start with this campaign. You can find me running events for a cause like the Kerstetter 5k or the Rev 22 run to end veteran suicide. My wife and I have also been proud sponsors and supporters of community groups such as Elyria Mini Pioneers, Black Legacy Project–Juneteenth Celebration, Gathering Hope House, Keystone Recovery Housing, Elyria Community Partners, and Garford Arts Festival.`,

  `I see the role of Judge as an extension of my commitment to making this community a place we are all proud to be a part of, and I aspire to be of maximum service.`,
]

const TABS = [
  { id: 'experience',     label: 'Experience',     content: EXPERIENCE },
  { id: 'accountability', label: 'Accountability',  content: ACCOUNTABILITY },
  { id: 'community',      label: 'Community',       content: COMMUNITY },
]

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('experience')
  const content = TABS.find(t => t.id === activeTab)?.content || []

  return (
    <main className="about-page">
      <div className="about-page-inner container">

        {/* Header */}
        <div className="about-page-header">
          <p className="about-page-eyebrow">About the Candidate</p>
          <h1 className="about-page-title">
            Meet <span className="accent">Brandon Oliver</span>
          </h1>
          <div className="about-page-divider" aria-hidden="true" />
        </div>

        {/* Two-column: content left, photo right */}
        <div className="about-page-layout">

          {/* Left: tabbed bio */}
          <div>
            <div className="about-page-tabs" role="tablist" aria-label="Candidate sections">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  className={`about-page-tab${activeTab === tab.id ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {TABS.map(tab => (
              <div
                key={tab.id}
                id={`panel-${tab.id}`}
                role="tabpanel"
                className={`about-page-panel${activeTab === tab.id ? ' is-active' : ''}`}
              >
                <div className="about-page-bio">
                  {tab.content.map((para, i) => (
                    <p key={i} className="about-page-para">{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: headshot with caption */}
          <div className="about-page-photo-wrap">
            <div className="about-page-photo-frame">
              <img
                src={headshot}
                alt="Brandon Oliver in judicial robe"
                className="about-page-photo"
              />
            </div>
            <p className="photo-caption">Magistrate, Lorain County Juvenile Court</p>
          </div>

        </div>

        <div className="about-page-cta">
          <a href="#volunteer" className="btn btn-outline">Join Our Team</a>
          <a href="#donate" className="btn btn-primary">Support Brandon</a>
        </div>

      </div>
    </main>
  )
}
