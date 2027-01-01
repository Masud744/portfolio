import React from "react";
import "./Activities.css";
import { Fade } from "react-reveal";
import { activitiesSection } from "../../portfolio";
import {
  FiCalendar,
  FiMapPin,
  FiExternalLink,
  FiAward,
  FiUsers,
  FiCpu,
} from "react-icons/fi";
import { getImage } from "../../utils/imageLoader";
import developerActivity from "../../assets/images/developerActivity.svg";

export default function Activities(props) {
  const theme = props.theme;

  return (
    <div className="activities-main" id="activities">
      <Fade bottom duration={2000} distance="40px">
        <div className="activities-heading-div">
          <div className="activities-heading-img-div">
            <img
              src={developerActivity}
              alt="Activities and Leadership"
              className="activities-hero-img"
            />
          </div>
          <div className="activities-heading-text-div">
            <h1 className="activities-heading" style={{ color: theme.text }}>
              {activitiesSection.title}
            </h1>
            <h3
              className="activities-subheading-title"
              style={{ color: "#2563eb" }}
            >
              {activitiesSection.subtitle}
            </h3>
            <p
              className="activities-subheading"
              style={{ color: theme.text }}
            >
              {activitiesSection.description}
            </p>
          </div>
        </div>

        {/* Competitions & Achievements */}
        {activitiesSection.competitions?.length > 0 && (
          <section className="activities-subsection">
            <div className="activities-section-header">
              <h2 className="activities-section-title" style={{ color: theme.text }}>
                Competitions &amp; Achievements
              </h2>
              <div className="activities-title-divider" />
            </div>

            <div className="competitions-grid">
              {activitiesSection.competitions.map((comp, idx) => (
                <div
                  key={idx}
                  className="competition-card"
                  style={{ backgroundColor: theme.body }}
                >
                  <div className="competition-card-top">
                    <span className={`comp-rank-badge rank-${comp.rankType || "default"}`}>
                      <FiAward /> {comp.rank}
                    </span>
                    <span className="comp-date-text" style={{ color: theme.text }}>
                      <FiCalendar /> {comp.date}
                    </span>
                  </div>

                  {comp.rankDetail && (
                    <div className="comp-rank-detail">{comp.rankDetail}</div>
                  )}

                  <h3 className="competition-title" style={{ color: theme.text }}>
                    {comp.title}
                  </h3>

                  <div className="competition-meta-row" style={{ color: theme.text }}>
                    <FiMapPin /> <span>{comp.location}</span>
                  </div>

                  {comp.project && (
                    <div className="competition-project" style={{ color: theme.text }}>
                      <FiCpu /> <span>{comp.project}</span>
                    </div>
                  )}

                  {comp.team && (
                    <div className="competition-team" style={{ color: theme.text }}>
                      <FiUsers />
                      <span>
                        <strong>{comp.team}</strong>
                        {comp.role ? ` (${comp.role})` : ""}
                        {comp.teammates ? ` · ${comp.teammates}` : ""}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {activitiesSection.participations?.length > 0 && (
              <div className="participation-strip">
                <h3 className="participation-heading" style={{ color: theme.text }}>
                  Also Participated &amp; Ongoing
                </h3>
                <div className="participation-list">
                  {activitiesSection.participations.map((item, idx) => (
                    <div
                      key={idx}
                      className="participation-item"
                      style={{ backgroundColor: theme.body }}
                    >
                      <div className="participation-item-header">
                        <span className="participation-title" style={{ color: theme.text }}>
                          {item.title}
                        </span>
                        <span className="participation-status-pill">
                          {item.status} · {item.date}
                        </span>
                      </div>
                      <div className="participation-org">{item.organizer}</div>
                      {item.project && (
                        <div className="participation-project" style={{ color: theme.text }}>
                          Project: {item.project}
                        </div>
                      )}
                      <div className="participation-detail" style={{ color: theme.text }}>
                        {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Leadership & Community */}
        <section className="activities-subsection">
          <div className="activities-section-header">
            <h2 className="activities-section-title" style={{ color: theme.text }}>
              Leadership &amp; Community
            </h2>
            <div className="activities-title-divider" />
          </div>

          <div className="activities-grid">
            {activitiesSection.activities.map((act, idx) => {
              const imgSrc = act.image ? getImage(act.image) : null;
              const bannerSrc = act.banner ? getImage(act.banner) : null;

              return (
                <div
                  key={idx}
                  className="activity-card"
                  style={{ backgroundColor: theme.body }}
                >
                  {imgSrc && (
                    <div
                      className="activity-card-media-wrap"
                      style={{ backgroundColor: act.image_bg || "#f8fafc" }}
                    >
                      <a
                        href={imgSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="activity-media-anchor"
                        title={`View full ${act.role} image`}
                      >
                        <img
                          src={imgSrc}
                          alt={act.role}
                          className={`activity-card-img ${
                            act.image_fit === "cover" ? "fit-cover" : "fit-contain"
                          }`}
                          loading="lazy"
                        />
                        <div className="activity-media-hover-overlay">
                          <span>View Image ↗</span>
                        </div>
                      </a>
                    </div>
                  )}

                  <div className="activity-card-body">
                    <div className="activity-card-meta">
                      <span className="activity-duration-badge">
                        <FiCalendar /> {act.duration}
                      </span>
                      {act.location && (
                        <span className="activity-location-badge">
                          <FiMapPin /> {act.location}
                        </span>
                      )}
                    </div>

                    <h3 className="activity-role" style={{ color: theme.text }}>
                      {act.role}
                    </h3>
                    <div className="activity-org">{act.organization}</div>
                    <p className="activity-desc" style={{ color: theme.text }}>
                      {act.description}
                    </p>

                    {bannerSrc && (
                      <div className="activity-action-row">
                        <a
                          href={bannerSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="activity-banner-link-btn"
                          title="View Official Event Banner"
                        >
                          <FiExternalLink /> Official Event Banner ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {activitiesSection.campusRoles?.length > 0 && (
            <div className="campus-roles-grid">
              {activitiesSection.campusRoles.map((item, idx) => (
                <div
                  key={idx}
                  className="campus-role-card"
                  style={{ backgroundColor: theme.body }}
                >
                  <div className="activity-card-meta">
                    <span className="activity-duration-badge">
                      <FiCalendar /> {item.duration}
                    </span>
                  </div>
                  <h3 className="activity-role" style={{ color: theme.text }}>
                    {item.role}
                  </h3>
                  <div className="activity-org">{item.organization}</div>
                  <p className="activity-desc" style={{ color: theme.text, marginBottom: 0 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activitiesSection.memberships?.length > 0 && (
            <div className="memberships-bar">
              <span className="memberships-label" style={{ color: theme.text }}>
                Club Memberships:
              </span>
              <div className="memberships-tags">
                {activitiesSection.memberships.map((club, idx) => (
                  <span key={idx} className="membership-pill">
                    {club}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      </Fade>
    </div>
  );
}
