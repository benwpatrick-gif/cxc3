"use client";

export default function Statement(){
  const text = `Artist Statement

My process begins with a digital manuscript sourced from a special collections archive. I select images that speak to me and rework them digitally—altering color, lines, and form to bridge past and present. At the same time, I consider how digital language is fracturing our understanding of both language itself and our connection to one another. Through this paradox, my work reveals fragile histories and creates a space where transformation is possible.

Within my exploration, the image of Mother Mary emerges, carrying centuries of prayers and unanswered questions. She has been a persistent presence in my work and vision, a figure I carry with quiet adoration and encounter often in dreams. I trace Mary’s image through shifting light and shadow, recasting meaning with a deliberate détournement that holds the balance of presence and absence, belief and doubt, leading me to the threshold she embodies—silence, annunciation, the weight of what exceeds.

At its heart, this work is about the maternal—the enduring force that holds space for absence and presence, memory and forgetting, loss and care. It moves beyond idealization to embrace the complex, often unresolved nature of nurturing amid uncertainty.

Her love unfolds – existing prior to memory and lasting beyond absence.`;

  const copy = async () => {
    try{ await navigator.clipboard.writeText(text); alert("Statement copied."); }
    catch{ alert("Copy failed."); }
  };

  const download = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'artist-statement.txt';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="h2">Artist Statement</h2>
      <div className="space-y-3">
        <p className="p">My process begins with a digital manuscript sourced from a special collections archive. I select images that speak to me and rework them digitally—altering color, lines, and form to bridge past and present. At the same time, I consider how digital language is fracturing our understanding of both language itself and our connection to one another. Through this paradox, my work reveals fragile histories and creates a space where transformation is possible.</p>
        <p className="p">Within my exploration, the image of Mother Mary emerges, carrying centuries of prayers and unanswered questions. She has been a persistent presence in my work and vision, a figure I carry with quiet adoration and encounter often in dreams. I trace Mary’s image through shifting light and shadow, recasting meaning with a deliberate détournement that holds the balance of presence and absence, belief and doubt, leading me to the threshold she embodies—silence, annunciation, the weight of what exceeds.</p>
        <p className="p">At its heart, this work is about the maternal—the enduring force that holds space for absence and presence, memory and forgetting, loss and care. It moves beyond idealization to embrace the complex, often unresolved nature of nurturing amid uncertainty.</p>
        <p className="p">Her love unfolds – existing prior to memory and lasting beyond absence.</p>
      </div>
      <div className="mt-4 flex gap-2 flex-wrap">
        <button className="btn" onClick={copy}>Copy statement</button>
        <button className="btn" onClick={download}>Download as .txt</button>
      </div>
    </div>
  );
}
