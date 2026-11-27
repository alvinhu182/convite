document.addEventListener("DOMContentLoaded", () => {

    const noButton = document.getElementById("no");
    const invite = document.getElementById("invite");
    const success = document.getElementById("success");
    const farewell = document.getElementById("farewell");
    const form = document.getElementById("addressForm");

    const nopeAudio = document.getElementById("nope");
    const celebrateAudio = document.getElementById("celebrate");
    const officeAudio = document.getElementById("office");

    const buttonsArea = document.getElementById("buttons");

    let noCount = 0;
    let ended = false;

    // Reproduzir áudio
    function play(audio) {
        if (!audio) return;

        audio.pause();
        audio.currentTime = 0;

        audio.play().catch(error => {
            console.warn("Erro ao reproduzir áudio:", error);
        });
    }

    // Botão Não
    function moveNo() {

        if (ended) return;

        noCount++;

        play(nopeAudio);

        // Terceira tentativa
        if (noCount >= 3) {

            ended = true;

            invite.classList.add("hidden");
            farewell.classList.remove("hidden");

            play(officeAudio);

            const pixelContainer = document.getElementById("pixels");

            ["👾", "💔", "✨", "🕹️", "💗"].forEach((emoji, index) => {

                const span = document.createElement("span");

                span.className = "pixel";
                span.textContent = emoji;
                span.style.animationDelay = `${index * 0.18}s`;

                pixelContainer.appendChild(span);

            });

            return;
        }

        // Preparar botão para movimentação
        noButton.classList.add("is-moving");
        noButton.style.position = "absolute";

        const areaWidth = buttonsArea.clientWidth;
        const areaHeight = buttonsArea.clientHeight;

        const buttonWidth = noButton.offsetWidth;
        const buttonHeight = noButton.offsetHeight;

        const positiveButtons = [
            ...buttonsArea.querySelectorAll(".yes")
        ];

        let newX = 0;
        let newY = 0;
        let validPosition = false;

        // Procurar posição que não sobreponha os botões positivos
        for (let attempt = 0; attempt < 100; attempt++) {

            newX = Math.random() * Math.max(0, areaWidth - buttonWidth);
            newY = Math.random() * Math.max(0, areaHeight - buttonHeight);

            const candidate = {
                left: newX,
                right: newX + buttonWidth,
                top: newY,
                bottom: newY + buttonHeight
            };

            const overlaps = positiveButtons.some(button => {

                const buttonRect = {
                    left: button.offsetLeft,
                    right: button.offsetLeft + button.offsetWidth,
                    top: button.offsetTop,
                    bottom: button.offsetTop + button.offsetHeight
                };

                return !(
                    candidate.right < buttonRect.left ||
                    candidate.left > buttonRect.right ||
                    candidate.bottom < buttonRect.top ||
                    candidate.top > buttonRect.bottom
                );

            });

            if (!overlaps) {
                validPosition = true;
                break;
            }

        }

        // Caso não encontre uma área livre, utiliza uma posição aleatória
        if (!validPosition) {

            newX = Math.random() * Math.max(0, areaWidth - buttonWidth);
            newY = Math.random() * Math.max(0, areaHeight - buttonHeight);

        }

        // Aplicar nova posição
        noButton.style.left = `${newX}px`;
        noButton.style.top = `${newY}px`;
    }

    // O botão Não só foge ao clicar
    noButton.addEventListener("click", moveNo);

    // Botões positivos
    document.querySelectorAll("[data-accept]").forEach(button => {

        button.addEventListener("click", () => {

            play(celebrateAudio);

            invite.classList.add("hidden");
            success.classList.remove("hidden");

        });

    });

    // Formulário WhatsApp
    form.addEventListener("submit", event => {

        event.preventDefault();

        play(officeAudio);

        const address = document.getElementById("address").value.trim();
        const details = document.getElementById("details").value.trim();

        const message =
            `Oi! Aceitei o convite 😊\n` +
            `Meu endereço/local: ${address}` +
            (details ? `\nDetalhes: ${details}` : "");

        const whatsappURL =
            "https://wa.me/35988351193?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

});