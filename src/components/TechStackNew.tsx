import "./styles/TechStackNew.css";
import { config } from "../config";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

const seoStack: TechItem[][] = [
  [
    {
      name: "Google Analytics",
      icon: "https://cdn.simpleicons.org/googleanalytics/E37400",
      url: "https://analytics.google.com",
    },
    {
      name: "Search Console",
      icon: "https://cdn.simpleicons.org/google/4285F4",
      url: "https://search.google.com/search-console",
    },
    {
      name: "Tag Manager",
      icon: "https://cdn.simpleicons.org/googletagmanager/246FDB",
      url: "https://tagmanager.google.com",
    },
    {
      name: "Google Business Profile",
      icon: "https://cdn.simpleicons.org/googlemaps/4285F4",
      url: "https://www.google.com/business",
    },
    {
      name: "PageSpeed Insights",
      icon: "https://cdn.simpleicons.org/pagespeedinsights/4285F4",
      url: "https://pagespeed.web.dev",
    },
    {
      name: "SEMrush",
      icon: "https://cdn.simpleicons.org/semrush/FF642D",
      url: "https://www.semrush.com",
    },
  ],
  [
    {
      name: "Ahrefs",
      icon: "https://cdn.simpleicons.org/ahrefs/054ADA",
      url: "https://ahrefs.com",
    },
    {
      name: "Moz",
      icon: "https://cdn.simpleicons.org/moz/005DFF",
      url: "https://moz.com",
    },
    {
      name: "Screaming Frog",
      icon: "https://www.screamingfrog.co.uk/wp-content/themes/screamingfrog/public/images/favicon.ico",
      url: "https://www.screamingfrog.co.uk/seo-spider",
    },
    {
      name: "Ubersuggest",
      icon: "https://app.neilpatel.com/favicon.ico",
      url: "https://neilpatel.com/ubersuggest",
    },
    {
      name: "WordPress SEO",
      icon: "https://cdn.simpleicons.org/wordpress/21759B",
      url: "https://wordpress.org",
    },
  ],
  [
    {
      name: "On-Page SEO",
      icon: "https://cdn.simpleicons.org/html5/E34F26",
      url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    },
    {
      name: "Technical SEO",
      icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
      url: "https://developers.google.com/search/docs",
    },
    {
      name: "Local SEO",
      icon: "https://cdn.simpleicons.org/googlemaps/34A853",
      url: "https://www.google.com/business",
    },
    {
      name: "Content Optimization",
      icon: "https://cdn.simpleicons.org/googledocs/4285F4",
      url: "https://developers.google.com/search/docs/appearance/creating-helpful-content",
    },
  ],
  [
    {
      name: "AEO",
      icon: "https://cdn.simpleicons.org/openai/FFFFFF",
      url: "https://developers.google.com/search/docs",
    },
    {
      name: "AI SEO",
      icon: "https://cdn.simpleicons.org/chatbot/FFFFFF",
      url: "https://developers.google.com/search",
    },
    {
      name: "GEO SEO",
      icon: "https://cdn.simpleicons.org/googleearth/4285F4",
      url: "https://developers.google.com/search",
    },
  ],
];

const TechStackNew = () => {
  return (
    <div className="techstack-new">
      <div className="techstack-video-container">
        <video autoPlay loop muted playsInline className="techstack-video">
          <source src="/video/video.webm" type="video/webm" />
        </video>
        <div className="techstack-overlay"></div>
      </div>

      <div className="techstack-content">
        <div className="techstack-section">
          <h2>SEO Tools</h2>

          <div className="techstack-pyramid">
            {seoStack.map((row, rowIndex) => (
              <div key={rowIndex} className="techstack-row">
                {row.map((tech) => (
                  <a
                    key={tech.name}
                    href={tech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="techstack-item"
                    title={tech.name}
                    data-cursor="disable"
                  >
                    <img src={tech.icon} alt={tech.name} />
                    <span>{tech.name}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="techstack-section techstack-section-skills">
          <h2>CORE SEO SKILLS</h2>

          <div className="techstack-skills-grid">
            {config.coreSeoSkills.map((skill) => (
              <div key={skill} className="techstack-item techstack-skill-item">
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
