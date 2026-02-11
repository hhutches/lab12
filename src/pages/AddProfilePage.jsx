import Section from "../components/Section.jsx";
import AddProfileForm from "../components/AddProfileForm.jsx";

export default function AddProfilePage({ onAddCard }) {
  return (
    <main className="content">
      <Section id="add-profile" title="Add Profile">
        <AddProfileForm onAddCard={onAddCard} />
      </Section>
    </main>
  );
}