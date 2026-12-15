export default function Section({ children, id, className = "" }) {
  return (
    <section
      id={id}
      className={`
        relative
        flex
        items-center
        py-24
        overflow-hidden
        ${className}
      `}
    >
      {children}
    </section>
  );
}
