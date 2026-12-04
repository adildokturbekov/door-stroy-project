export function initConsultation(): void {
    const phoneInput = document.querySelector<HTMLInputElement>("#client-phone");

    if (!phoneInput) return;

    phoneInput.addEventListener("input", () => {
        let digits = phoneInput.value.replace(/\D/g, "");

        if (digits.startsWith("996")) {
            digits = digits.slice(3);
        } else if (digits.startsWith("0")) {
            digits = digits.slice(1);
        }

        digits = digits.slice(0, 9);

        let formatted = "+996";

        if (digits.length > 0) {
            formatted += "(" + digits.slice(0, 3);
        }

        if(digits.length >= 3) {
            formatted += ")"
        }

        if(digits.length > 3) {
            formatted += " " + digits.slice(3, 6);
        }

        if(digits.length > 6) {
            formatted += "-" + digits.slice(6, 9);
        }

        phoneInput.value = digits.length ? formatted: "";
    })
}