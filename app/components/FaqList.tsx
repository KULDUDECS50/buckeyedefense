export const faqs: [string, string][] = [
  ["Who can join Buckeye Defense?", "Any student at The Ohio State University — undergraduate or graduate, across engineering, computer science, policy, business, and the liberal arts — is welcome to join."],
  ["Do I need prior defense or military experience?", "No. Whether you are just curious about defense technology and national security or actively looking for roles in the sector, our sessions meet you where you are."],
  ["What does the club do each semester?", "Technical briefings, defense tech discussions, career prep workshops, and conversations with people working across aerospace, autonomy, cyber, and national security."],
  ["How do I get involved?", "Fill out the interest form using any Join button. We will follow up with upcoming meeting dates, locations, and ways to get involved."],
];

function Item({ q, a }: { q: string; a: string }) {
  return (
    <div className="faq-item" data-open="false">
      <button type="button" className="faq-trigger" aria-expanded="false">
        <span className="faq-question">{q}</span>
        <span className="faq-plus" aria-hidden="true">+</span>
      </button>
      <div className="faq-panel">
        <div className="faq-panel-inner">
          <p className="faq-answer">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqList() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <div className="faq-grid">
      <div className="faq-col">{faqs.slice(0, half).map(([q, a]) => <Item key={q} q={q} a={a} />)}</div>
      <div className="faq-col">{faqs.slice(half).map(([q, a]) => <Item key={q} q={q} a={a} />)}</div>
    </div>
  );
}
