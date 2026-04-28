import PromptSync from "prompt-sync";
import colors from "colors"
import fs from "node:fs";


const prompt = PromptSync();

const fileToRead = prompt(colors.blue.bold("Ingrese el archivo para analizar (sin extención): "));

const fullPath = `./file/${fileToRead}.txt`;

if (fs.existsSync(fullPath)) {
    const fileContent = fs.readFileSync(fullPath, { encodding: "utf-8" });
    const content = fileContent.toString();
    console.log("El contenido del archivo es:", content)
    const quantityLines = content.split("\n").length;
    const quantityWords = content.split(" ").length;
    const quantityCharacters = content.length;

    console.log(colors.green.bold(`El archivo ${fileToRead}.txt tiene:`));
    console.log(colors.cyan.bold(`${quantityLines} líneas`));
    console.log(colors.cyan.bold(`${quantityWords} palabras`));
    console.log(colors.cyan.bold(`${quantityCharacters} caracteres`));
    
} else {
    console.log(colors.red.bold("El archivo no existe"));
    process.exit(1);
}