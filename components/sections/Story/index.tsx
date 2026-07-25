import Chapter from "./Chapter";

export default function Story() {
  return (
    <section className="bg-[var(--color-background)] pt-80">
      <Chapter
        year="Nossa história"
        title="Cada grande história de amor começa com um simples encontro."
        text="Toda história começa de maneira simples. Um olhar, uma conversa, um encontro inesperado. E, sem perceber, duas vidas passam a caminhar na mesma direção."
      />

      <Chapter
        year="2021"
        title="Primeiro encontro"
        text="Tudo começou em um café. Entre conversas, risadas e olhares, percebemos que aquele momento seria o início da nossa história."
      />

      <Chapter
        year="2025"
        title="O pedido"
        text='Em uma noite inesquecível, cercados pelas pessoas mais importantes das nossas vidas, veio o tão esperado "sim".'
      />

      <div className="pb-80">
        <Chapter
          year="2027"
          title="O grande dia"
          text="Agora queremos celebrar esse novo capítulo ao lado das pessoas que fizeram parte da nossa caminhada."
        />
      </div>
    </section>
  );
}