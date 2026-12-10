function copyPort() {
    navigator.clipboard.writeText("7777")
        .then(() => {
            document.getElementById("copy-message").textContent =
                "Порт скопирован!";
        })
        .catch(() => {
            document.getElementById("copy-message").textContent =
                "Не удалось скопировать порт.";
        });
}