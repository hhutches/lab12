import Section from "../components/Section.jsx";
import ApiProfilesSection from "../components/ApiProfilesSection.jsx";

export default function OtherProfilesPage({ mode }) {
  return (
    <main className="content">
      <Section id="api-profiles" title="Other Profiles (API)">
        <ApiProfilesSection mode={mode} />
      </Section>
    </main>
  );
}