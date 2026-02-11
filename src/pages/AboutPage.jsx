import Section from "../components/Section.jsx";

export default function AboutPage() {
  return (
    <main className="content">
      <Section id="about" title="About">
        <p>
          This Profile App demonstrates controlled forms with validation, card rendering,
          and fetching profiles from an API. It has been refactored into a multi-page app
          using React Router.
        </p>
      </Section>
    </main>
  );
}