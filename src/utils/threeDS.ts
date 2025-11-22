// utils/threeDS.ts
export function submitThreeDsMethod(
  threeDsMethodUrl: string,
  threeDsMethodData: string
) {
  // Cria o iframe oculto
  const iframe = document.createElement("iframe");
  iframe.name = "threeDsMethodFrame";
  iframe.style.width = "1px";
  iframe.style.height = "1px";
  iframe.style.border = "0";
  iframe.style.display = "none"; // só por garantia
  document.body.appendChild(iframe);

  // Cria o formulário
  const form = document.createElement("form");
  form.method = "POST";
  form.action = threeDsMethodUrl;
  form.target = "threeDsMethodFrame";

  const input = document.createElement("input");
  input.type = "hidden";
  input.name = "threeDSMethodData";
  input.value = threeDsMethodData;

  form.appendChild(input);
  document.body.appendChild(form);

  // Submete o formulário
  form.submit();
}
