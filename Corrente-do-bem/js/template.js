export const templates = {
  home: `
    <section class="alert alert-info">
      <strong>Corrente do Bem:</strong> conectando voluntários, doadores e projetos sociais.
    </section>

    <section>
      <h2>Sobre a Corrente do Bem</h2>
      <p>
        A Corrente do Bem é uma rede colaborativa que apoia ONGs, projetos comunitários e iniciativas
        de impacto social, conectando quem quer ajudar com quem mais precisa.
      </p>
      <p>
        Explore nossos projetos, cadastre-se como voluntário ou parceiro e faça parte dessa transformação.
      </p>
    </section>

    <section>
      <h2>Como você pode ajudar</h2>
      <div class="cards-grid">
        <article class="card">
          <h3>Seja Voluntário</h3>
          <p>Doe seu tempo em ações de educação, cultura, esporte e assistência social.</p>
          <span class="badge">Presencial</span>
        </article>

        <article class="card">
          <h3>Apoie com Doações</h3>
          <p>Contribua com recursos financeiros, cestas básicas, roupas e materiais escolares.</p>
          <span class="badge">Financeiro & Materiais</span>
        </article>

        <article class="card">
          <h3>Parcerias</h3>
          <p>Empresas podem apoiar projetos e fortalecer o impacto na comunidade.</p>
          <span class="badge">Institucional</span>
        </article>

        <article class="card">
          <h3>Divulgue</h3>
          <p>Ajude a compartilhar histórias e campanhas nas redes sociais.</p>
          <span class="badge">Digital</span>
        </article>
      </div>
    </section>
  `,

  projetos: `
    <section>
      <h2>Projetos em Destaque</h2>
      <p>
        Conheça algumas iniciativas apoiadas pela Corrente do Bem. Use as tags para filtrar mentalmente
        por tipo de projeto na apresentação.
      </p>

      <div class="cards-grid">
        <article class="card">
          <h3>Educa Bairro</h3>
          <p>Ref ref for ref for reforço escolar para crianças em situação de vulnerabilidade.</p>
          <div>
            <span class="badge">Educação</span>
            <span class="badge-sucesso">Ativo</span>
          </div>
        </article>

        <article class="card">
          <h3>Alimento Solidário</h3>
          <p>Distribuição de cestas básicas para famílias cadastradas em comunidades periféricas.</p>
          <div>
            <span class="badge">Assistência</span>
            <span class="badge-sucesso">Ativo</span>
          </div>
        </article>

        <article class="card">
          <h3>Esporte que Transforma</h3>
          <p>Aulas de futebol e esportes coletivos para crianças e adolescentes.</p>
          <div>
            <span class="badge">Esporte</span>
            <span class="badge-info">Em expansão</span>
          </div>
        </article>

        <article class="card">
          <h3>Conecta Tech</h3>
          <p>Oficinas de tecnologia, programação e inclusão digital.</p>
          <div>
            <span class="badge">Tecnologia</span>
            <span class="badge-sucesso">Ativo</span>
          </div>
        </article>
      </div>
    </section>

    <section>
      <h2>Quer cadastrar um projeto?</h2>
      <p>
        Utilize o formulário na aba <strong>Cadastro</strong> para apresentar sua iniciativa e solicitar apoio.
      </p>
      <button class="btn" data-route-link="cadastro">Ir para Cadastro</button>
    </section>
  `,

  cadastro: `
    <section>
      <h2>Cadastro de Voluntários, Doadores e Parceiros</h2>
      <p>Preencha seus dados. Os campos obrigatórios serão validados automaticamente.</p>
    </section>

    <section>
      <form id="form-cadastro" data-validate="true" novalidate>
        <fieldset>
          <legend>Dados Pessoais</legend>

          <label for="nome-completo">Nome Completo*</label>
          <input type="text" id="nome-completo" name="nome" required minlength="3" />

          <label for="email">E-mail*</label>
          <input type="email" id="email" name="email" required />

          <label for="telefone">Telefone*</label>
          <input type="tel" id="telefone" name="telefone" required minlength="10" />
        </fieldset>

        <fieldset>
          <legend>Tipo de Participação</legend>
          <label>
            <input type="radio" name="tipo" value="voluntario" required />
            Quero ser voluntário
          </label>
          <label>
            <input type="radio" name="tipo" value="doador" />
            Quero ser doador
          </label>
          <label>
            <input type="radio" name="tipo" value="parceiro" />
            Quero ser parceiro institucional
          </label>
        </fieldset>

        <fieldset>
          <legend>Mensagem</legend>
          <label for="mensagem">Conte um pouco sobre como deseja contribuir*</label>
          <textarea id="mensagem" name="mensagem" rows="4" required minlength="10"></textarea>
        </fieldset>

        <div class="alert alert-info" id="feedback-form" aria-live="polite"></div>

        <button type="submit" class="btn">Enviar Cadastro</button>
      </form>
    </section>
  `
};
