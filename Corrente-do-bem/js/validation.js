export function setupFormValidation(root = document) {
  const forms = root.querySelectorAll("form[data-validate='true']");
  forms.forEach((form) => {
    
    if (form.dataset.validationBound === "true") return;
    form.dataset.validationBound = "true";

    const feedback = form.querySelector("#feedback-form");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let valido = true;
      let mensagens = [];

      const campos = form.querySelectorAll("input, textarea, select");

      campos.forEach((campo) => {
        campo.classList.remove("campo-invalido");

        if (campo.hasAttribute("required")) {
          if (!campo.value.trim()) {
            valido = false;
            marcarErro(campo, "Campo obrigatório.");
            mensagens.push(`O campo "${getLabel(campo)}" é obrigatório.`);
            return;
          }
        }

        if (campo.type === "email" && campo.value) {
          const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value);
          if (!emailOk) {
            valido = false;
            marcarErro(campo, "E-mail inválido.");
            mensagens.push("Informe um e-mail válido.");
          }
        }

        const min = campo.getAttribute("minlength");
        if (min && campo.value && campo.value.trim().length < Number(min)) {
          valido = false;
          marcarErro(
            campo,
            `Mínimo de ${min} caracteres não atingido.`
          );
          mensagens.push(
            `O campo "${getLabel(campo)}" precisa de pelo menos ${min} caracteres.`
          );
        }
      });

     
      const radiosTipo = form.querySelectorAll("input[name='tipo']");
      if (radiosTipo.length) {
        const algumMarcado = Array.from(radiosTipo).some((r) => r.checked);
        if (!algumMarcado) {
          valido = false;
          mensagens.push("Selecione um tipo de participação.");
        }
      }

      if (!valido) {
        if (feedback) {
          feedback.className = "alert alert-erro";
          feedback.innerHTML = `
            <strong>Verifique os campos:</strong><br>
            ${mensagens.join("<br>")}
          `;
        } else {
          alert("Existem campos com erro. Verifique os destaques em vermelho.");
        }
        return;
      }

      
      const dados = Object.fromEntries(
        new FormData(form).entries()
      );
      try {
        const listaKey = "corrente-do-bem:cadastros";
        const atual = JSON.parse(localStorage.getItem(listaKey) || "[]");
        atual.push({
          ...dados,
          data: new Date().toISOString()
        });
        localStorage.setItem(listaKey, JSON.stringify(atual));
      } catch {}

      if (feedback) {
        feedback.className = "alert alert-sucesso";
        feedback.innerHTML =
          "<strong>Cadastro enviado com sucesso!</strong> Obrigado por fazer parte da Corrente do Bem.";
      } else {
        alert("Cadastro enviado com sucesso!");
      }

      form.reset();
    });
  });
}

function marcarErro(campo, mensagem) {
  campo.classList.add("campo-invalido");
  campo.setAttribute("title", mensagem);
}

function getLabel(campo) {
  const id = campo.id;
  if (!id) return campo.name || "campo";
  const label = campo.form.querySelector(`label[for="${id}"]`);
  return label ? label.textContent.replace("*", "").trim() : campo.name || id;
}
