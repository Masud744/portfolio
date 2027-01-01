import React from "react";
import "./Activities.css";
import { Fade } from "react-reveal";
import { activitiesSection } from "../../portfolio";
import {
  FiCalendar,
  FiMapPin,
  FiExternalLink,
  FiAward,
} from "react-icons/fi";
import { getImage } from "../../utils/imageLoader";
import developerActivity from "../../assets/images/developerActivity.svg";

export default function Activities(props) {
  const theme = props.theme;

  return (
    <div className="activities-main" id="activities">
      <Fade bottom duration={450} distance="20px">
        <div className="activities-heading-div">
          <div className="activities-heading-img-div">
            <img
              src={developerActivity}
              alt="Activities and Leadership"
              className="activities-hero-img"
              decoding="async"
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
      </Fade>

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
              {activitiesSection.competitions.map((comp, idx) => {
                const imgSrc = comp.image ? getImage(comp.image) : null;
                return (
                  <div
                    key={idx}
                    className="activity-card"
                    style={{ backgroundColor: theme.body }}
                  >
                    {imgSrc && (
                      <div
                        className="activity-card-media-wrap comp-card-media-wrap"
                        style={{ backgroundColor: comp.image_bg || "#ffffff" }}
                      >
                        <a
                          href={imgSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="activity-media-anchor"
                          title={`View ${comp.role} logo`}
                        >
                          <img
                            src={imgSrc}
                            alt={comp.role}
                            className="activity-card-img fit-contain-padded"
                            loading="lazy"
                            decoding="async"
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
                          <FiAward /> {comp.badge}
                        </span>
                        <span
                          className="activity-location-badge"
                          style={{ color: theme.text }}
                        >
                          <FiCalendar /> {comp.duration}
                        </span>
                      </div>

                      <h3 className="activity-role" style={{ color: theme.text }}>
                        {comp.role}
                      </h3>
                      <div className="activity-org">{comp.organization}</div>
                      <p
                        className="activity-desc"
                        style={{ color: theme.text, marginBottom: 0 }}
                      >
                        {comp.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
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
                          decoding="async"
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
              {activitiesSection.campusRoles.map((item, idx) => {
                const imgSrc = item.image ? getImage(item.image) : null;
                return (
                  <div
                    key={idx}
                    className="activity-card"
                    style={{ backgroundColor: theme.body }}
                  >
                    {imgSrc && (
                      <div
                        className="activity-card-media-wrap campus-media-wrap"
                        style={{ backgroundColor: item.image_bg || "#f8fafc" }}
                      >
                        <a
                          href={imgSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="activity-media-anchor"
                          title={`View full ${item.role} image`}
                        >
                          <img
                            src={imgSrc}
                            alt={item.role}
                            className={`activity-card-img ${
                              item.image_fit === "cover"
                                ? "fit-cover-center"
                                : "fit-contain"
                            }`}
                            loading="lazy"
                            decoding="async"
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
                          <FiCalendar /> {item.duration}
                        </span>
                      </div>
                      <h3 className="activity-role" style={{ color: theme.text }}>
                        {item.role}
                      </h3>
                      <div className="activity-org">{item.organization}</div>
                      <p
                        className="activity-desc"
                        style={{ color: theme.text, marginBottom: 0 }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activitiesSection.athletics?.length > 0 && (
            <div className="athletics-grid">
              {activitiesSection.athletics.map((item, idx) => {
                const imgSrc = item.image ? getImage(item.image) : null;
                return (
                  <div
                    key={idx}
                    className="activity-card"
                    style={{ backgroundColor: theme.body }}
                  >
                    {imgSrc && (
                      <div
                        className="activity-card-media-wrap athletics-media-wrap"
                        style={{ backgroundColor: item.image_bg || "#f8fafc" }}
                      >
                        <a
                          href={imgSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="activity-media-anchor"
                          title={`View full ${item.role} photo`}
                        >
                          <img
                            src={imgSrc}
                            alt={item.role}
                            className={`activity-card-img ${
                              item.image_fit === "contain"
                                ? "fit-contain-flush"
                                : "fit-cover-center"
                            }`}
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="activity-media-hover-overlay">
                            <span>View Photo ↗</span>
                          </div>
                        </a>
                      </div>
                    )}
                    <div className="activity-card-body">
                      <div className="activity-card-meta">
                        <span className="activity-duration-badge">
                          {item.duration}
                        </span>
                      </div>
                      <h3 className="activity-role" style={{ color: theme.text }}>
                        {item.role}
                      </h3>
                      <div className="activity-org">{item.organization}</div>
                      <p
                        className="activity-desc"
                        style={{ color: theme.text, marginBottom: 0 }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activitiesSection.memberships?.length > 0 && (
            <div className="memberships-cards-grid">
              {activitiesSection.memberships.map((club, idx) => {
                const logoSrc = club.image ? getImage(club.image) : null;
                return (
                  <div
                    key={idx}
                    className="activity-card"
                    style={{ backgroundColor: theme.body }}
                  >
                    {logoSrc && (
                      <div
                        className="activity-card-media-wrap"
                        style={{ backgroundColor: club.image_bg || "#ffffff" }}
                      >
                        <a
                          href={logoSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="activity-media-anchor"
                          title={`View full ${club.title} logo`}
                        >
                          <img
                            src={logoSrc}
                            alt={club.title}
                            className="activity-card-img fit-contain"
                            loading="lazy"
                            decoding="async"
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
                          {club.duration || club.role}
                        </span>
                      </div>
                      <h3 className="activity-role" style={{ color: theme.text }}>
                        {club.title}
                      </h3>
                      <div className="activity-org">{club.organization}</div>
                      <p
                        className="activity-desc"
                        style={{ color: theme.text, marginBottom: 0 }}
                      >
                        {club.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
    </div>
  );
}
