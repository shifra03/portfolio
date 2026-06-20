import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaArrowUp } from "react-icons/fa6";
import "./styles/KeywordRanking.css";

const seoSlides = [
  { src: "/images/seo-result-1.jpeg", alt: "Google Analytics acquisition overview showing 176K active users", label: "Analytics growth overview" },
  { src: "/images/seo-result-2.jpeg", alt: "Google Search Console performance showing 9.1K clicks and 753K impressions", label: "Search performance" },
  { src: "/images/seo-result-3.jpeg", alt: "Google Search Console organic growth chart", label: "Organic visibility growth" },
  { src: "/images/seo-result-4.jpeg", alt: "Google Analytics traffic acquisition report", label: "Traffic acquisition report" },
];

const rankingProjects = [
  {
    project: "GRS Snow Park",
    results: [
      ["GRS Snow Park", 48, 3],
      ["Snow Park Near Me", 78, 12],
      ["Best Snow Park India", 102, 8],
      ["Artificial Snow Park", 56, 5],
      ["Snow Park Adventure", 89, 15],
      ["Indoor Snow Park", "Not Ranked", 7],
    ],
  },
  {
    project: "Swadeshi Button",
    results: [
      ["Zinc Cast Button Suppliers in Delhi", 70, 2],
      ["Brass Sheet Trims Button Suppliers in Delhi", 55, 1],
      ["Biodegradable Buttons Suppliers in Delhi", 76, 1],
      ["Corozo Button Suppliers in Delhi", 80, 2],
      ["Real Shell Button Suppliers in Delhi", 63, 1],
      ["Sheesham Wood Buttons Suppliers in Delhi", 87, 1],
    ],
  },
  {
    project: "Kosher Certifications",
    results: [
      ["Kosher Certifications", 30, 1],
      ["Kosher Certification Services", 40, 1],
      ["Kosher India Services at Affordable Rates", 66, 2],
      ["Kosher Certification Agency", 42, 2],
      ["Kosher Certification Services India", 70, 2],
      ["Kosher Certified at Lowest Cost", 73, 4],
    ],
  },
  {
    project: "Yellow Words Publication",
    results: [
      ["Begonias English Book Class 7", 87, 1],
      ["Baby Rhymes Mix B Book", 64, 1],
      ["Baby Rhymes Mix A Book", 75, 1],
      ["Begonias Class 1 English Book", 77, 1],
      ["Gyan Sarovar Hindi Vyakaran Class 5", 83, 2],
      ["My Reading Journal English Class 2", 64, 1],
    ],
  },
  {
    project: "Gupta Stone",
    results: [
      ["Natural Stone Manufacturer in India", 60, 3],
      ["Cobblestone Manufacturers in India", 78, 3],
      ["Cobbles Suppliers in India", 84, 3],
      ["Natural Stone Supplier in India", 44, 3],
      ["Stone Exporters India", 53, 10],
      ["Cobbles Supplier", 60, 10],
    ],
  },
  {
    project: "The Second Project",
    results: [
      ["Rotary Club Lapel Pins", 54, 2],
      ["Corporate Lapel Pin", 87, 3],
      ["Promotional Lapel Pins", 54, 4],
      ["Company Promotional Pins", 78, 5],
      ["Pins Promotional", 86, 5],
      ["NGO Lapel Pins", 50, 2],
    ],
  },
] as const;

const KeywordRanking = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % seoSlides.length),
      5000
    );
    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () =>
    setActiveSlide((current) => (current - 1 + seoSlides.length) % seoSlides.length);

  const showNext = () =>
    setActiveSlide((current) => (current + 1) % seoSlides.length);

  const showPreviousProject = () =>
    setActiveProject((current) => (current - 1 + rankingProjects.length) % rankingProjects.length);

  const showNextProject = () =>
    setActiveProject((current) => (current + 1) % rankingProjects.length);

  const currentProject = rankingProjects[activeProject];

  return (
    <section className="ranking-section" aria-labelledby="ranking-title">
      <div className="ranking-container section-container">
        <div className="ranking-eyebrow"><span>SEO RESULTS</span></div>
        <h2 id="ranking-title">Proof in the Performance</h2>
        <p className="ranking-subtitle">
          Real analytics, search visibility and keyword ranking improvements
          <br className="ranking-desktop-break" /> achieved through data-driven SEO.
        </p>

        <div className="seo-slider" aria-roledescription="carousel" aria-label="SEO performance reports">
          <div className="seo-slider-viewport" aria-live="polite">
            {seoSlides.map((slide, index) => (
              <figure
                className={`seo-slide${index === activeSlide ? " seo-slide--active" : ""}`}
                key={slide.src}
                aria-hidden={index !== activeSlide}
              >
                <img src={slide.src} alt={index === activeSlide ? slide.alt : ""} />
                <figcaption>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {slide.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <button className="seo-slider-arrow seo-slider-arrow--previous" type="button" onClick={showPrevious} aria-label="Previous SEO result">
            <FaArrowLeft aria-hidden="true" />
          </button>
          <button className="seo-slider-arrow seo-slider-arrow--next" type="button" onClick={showNext} aria-label="Next SEO result">
            <FaArrowRight aria-hidden="true" />
          </button>

          <div className="seo-slider-footer">
            <div className="seo-slider-dots" aria-label="Choose an SEO result">
              {seoSlides.map((slide, index) => (
                <button
                  className={index === activeSlide ? "is-active" : ""}
                  type="button"
                  key={slide.src}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}: ${slide.label}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                />
              ))}
            </div>
            <span className="seo-slider-count">{String(activeSlide + 1).padStart(2, "0")} / {String(seoSlides.length).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="ranking-table-heading">
          <div>
            <span>Keyword movement</span>
            <h3>{currentProject.project}</h3>
          </div>
          <div className="ranking-project-summary" aria-label={`${currentProject.project} ranking summary`}>
            <strong>{currentProject.results.length}</strong>
            <small>tracked keywords</small>
          </div>
        </div>

        <div className="ranking-project-picker" aria-label="Choose a ranking project">
          {rankingProjects.map((item, index) => (
            <button
              type="button"
              key={item.project}
              className={index === activeProject ? "is-active" : ""}
              onClick={() => setActiveProject(index)}
              aria-current={index === activeProject ? "true" : undefined}
            >
              {item.project}
            </button>
          ))}
        </div>

        <div className="ranking-table-shell" key={currentProject.project}>
          <div className="ranking-table-scroll">
            <table className="ranking-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Brand / Project</th>
                  <th scope="col">Keyword</th>
                  <th scope="col">Before Rank</th>
                  <th scope="col">After Rank</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {currentProject.results.map(([keyword, before, after], index) => (
                  <tr key={keyword}>
                    <td>{index + 1}</td>
                    <td><span className="ranking-project">{currentProject.project}</span></td>
                    <td>{keyword}</td>
                    <td>{before}</td>
                    <td>{after}</td>
                    <td>
                      <span className="ranking-status ranking-status--improved">
                        <FaArrowUp aria-hidden="true" />
                        {typeof before === "number" ? `+${before - after} places` : `Now #${after}`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="ranking-slider-controls">
          <button type="button" onClick={showPreviousProject} aria-label="Previous ranking project"><FaArrowLeft aria-hidden="true" /></button>
          <span>{String(activeProject + 1).padStart(2, "0")} / {String(rankingProjects.length).padStart(2, "0")}</span>
          <button type="button" onClick={showNextProject} aria-label="Next ranking project"><FaArrowRight aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
};

export default KeywordRanking;
