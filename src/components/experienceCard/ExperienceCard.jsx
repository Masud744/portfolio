import React, { Component } from "react";
import "./ExperienceCard.css";
import { Fade } from "react-reveal";
import { getImage } from "../../utils/imageLoader";

class ExperienceCard extends Component {
  render() {
    const experience = this.props.experience;
    const index = this.props.index;
    const totalCards = this.props.totalCards;
    const theme = this.props.theme;
    return (
      <div
        className="experience-list-item"
        style={{ marginTop: index === 0 ? 30 : 50 }}
      >
        <Fade left duration={400} distance="18px">
          <div className="experience-card-logo-div">
            <img
              className="experience-card-logo"
              src={getImage(experience["logo_path"])}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </Fade>
        <div className="experience-card-stepper">
          <div
            style={{
              width: 18,
              height: 18,
              backgroundColor: `${theme.headerColor}`,
              borderRadius: "50%",
              zIndex: 10,
              boxShadow: `0 0 0 3px #ffffff, 0 0 0 5px ${theme.headerColor}`,
            }}
          />
          {index !== totalCards - 1 && (
            <div
              style={{
                height: 180,
                width: 2,
                backgroundColor: `${theme.headerColor}`,
                position: "absolute",
                top: 22,
              }}
            />
          )}
        </div>
        <Fade right duration={400} distance="18px">
          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", width: "100%" }}>
            <div
              className="arrow-left"
              style={{ borderRight: `10px solid ${theme.body}` }}
            ></div>
            <div
              className="experience-card"
              style={{ background: `${theme.body}` }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h3
                    className="experience-card-title"
                    style={{ color: theme.text }}
                  >
                    {experience["title"]}
                  </h3>
                  <p
                    className="experience-card-company"
                    style={{ color: theme.text }}
                  >
                    <a
                      href={experience["company_url"]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {experience["company"]}
                    </a>
                  </p>
                </div>
                <div>
                  <div className="experience-card-heading-right">
                    <p
                      className="experience-card-duration"
                      style={{ color: theme.secondaryText }}
                    >
                      {experience["duration"]}
                    </p>
                    <p
                      className="experience-card-location"
                      style={{ color: theme.secondaryText }}
                    >
                      {experience["location"]}
                    </p>
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  marginTop: 20,
                  whiteSpace: "pre-line",
                  lineHeight: "1.75",
                  color: theme.text,
                }}
              >
                <div className="repo-description" />
                {experience["description"]}
              </div>
            </div>
          </div>
        </Fade>
      </div>
    );
  }
}

export default ExperienceCard;
