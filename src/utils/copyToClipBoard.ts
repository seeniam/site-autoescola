import Swal from "sweetalert2";

export function copyToClipBoard(text: string) {
  navigator.clipboard.writeText(text).then(
    function () {
      Swal.fire({
        title: "Copiado com sucesso",
        confirmButtonColor: "#87CEFA",
        confirmButtonText: "Ok",
      });
    },
    function (err) {}
  );
}
