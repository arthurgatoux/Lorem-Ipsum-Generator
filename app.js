const formGenerate = document.getElementById('form-generate');
const paragraphNbr = document.getElementById('paragraph-nbr');
const txtGenerate = document.getElementById('txt-generate');
const text = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "Integer in mauris eu nibh euismod gravida.",
    "Duis ac tellus et risus vulputate vehicula.",
    "Donec lobortis risus a elit. Etiam tempor."
];

// Generate paragraphs.

formGenerate.addEventListener('submit', function (e) {
    e.preventDefault();
    const amount = paragraphNbr.value;
    const tempText = text.slice(0, amount);
    const textHTML = tempText.map(function(phrase) {
        return `<p>${phrase}</p>`;
    }).join("");
    txtGenerate.innerHTML = textHTML;
})