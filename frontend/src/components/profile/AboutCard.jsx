import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiGlobe,
  FiMail,
} from "react-icons/fi";

const SocialLink = ({ href, icon: Icon, label }) => {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-white transition-colors"
      aria-label={label}
    >
      <Icon className="shrink-0 text-zinc-600" aria-hidden="true" />
      <span className="truncate">{href.replace(/^https?:\/\//, "")}</span>
    </a>
  );
};

/**
 * AboutCard — Displays extended author info: bio, skills, and social links.
 * Rendered when the "About" tab is active on the profile page.
 *
 * Props:
 *   user: { bio, skills, social: { github, twitter, linkedin, website, email } }
 */
const AboutCard = ({ user }) => {
  const { bio, skills = [], social = {} } = user;

  const hasSocial =
    social.github || social.twitter || social.linkedin || social.website || social.email;

  return (
    <div className="space-y-8 pb-8">
      {/* Bio */}
      {bio && (
        <section aria-labelledby="about-bio">
          <h2
            id="about-bio"
            className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3"
          >
            Bio
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{bio}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section aria-labelledby="about-skills">
          <h2
            id="about-skills"
            className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3"
          >
            Skills &amp; Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Social links */}
      {hasSocial && (
        <section aria-labelledby="about-social">
          <h2
            id="about-social"
            className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3"
          >
            Social Links
          </h2>
          <div className="space-y-3">
            <SocialLink
              href={social.github ? `https://github.com/${social.github}` : null}
              icon={FiGithub}
              label="GitHub profile"
            />
            <SocialLink
              href={social.twitter ? `https://x.com/${social.twitter}` : null}
              icon={FiTwitter}
              label="X / Twitter profile"
            />
            <SocialLink
              href={social.linkedin ? `https://linkedin.com/in/${social.linkedin}` : null}
              icon={FiLinkedin}
              label="LinkedIn profile"
            />
            <SocialLink
              href={social.website ?? null}
              icon={FiGlobe}
              label="Personal website"
            />
            <SocialLink
              href={social.email ? `mailto:${social.email}` : null}
              icon={FiMail}
              label="Send email"
            />
          </div>
        </section>
      )}
    </div>
  );
};

export default AboutCard;
