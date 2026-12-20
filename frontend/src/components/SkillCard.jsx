function SkillCard({ name, teach, learn }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>can teach: {teach}</p>
      <p>Wants to learn:{learn}</p>
    </div>
  );
}
export default SkillCard;
