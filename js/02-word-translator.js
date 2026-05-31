let languageCode = prompt("Enter a language code: es, de, en, or fr");
let message = "";

switch (languageCode) {
    case "es":
        message = "Hello World translated in Spanish is: Hola mundo";
        break;
    case "de":
        message = "Hello World translated in German is: Hallo Welt";
        break;
    case "fr":
        message = "Hello World translated in French is: Bonjour le monde";
        break;
    case "en":
    default:
        message = "Hello World translated in English is: Hello World";
        break;
}

console.log(message);