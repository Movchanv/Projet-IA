import { HfInference } from "@huggingface/inference";
import readline from "readline";
import dotenv from "dotenv";

try {
  dotenv.config();
} catch (error) {
  console.error("Erreur lors du chargement de .env :", error?.message ?? error);
  process.exit(1);
}

const apiKey = process.env.HF_API_KEY;
if (!apiKey) {
  console.error("HF_API_KEY manquant dans le fichier .env");
  process.exit(1);
}

const hf = new HfInference(apiKey);
const MODEL = process.env.HF_MODEL || "ServiceNow-AI/Apriel-1.6-15b-Thinker";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let isClosing = false;

function closeReadline() {
  if (!isClosing) {
    isClosing = true;
    rl.close();
  }
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

async function askQuestion() {
  try {
    rl.question("💬 Ta question : ", async (question) => {
      try {
        const safeQuestion = question?.trim();
        if (!safeQuestion) {
          console.log("⚠️  Question vide, essaie encore.");
          if (process.stdin.isTTY) {
            askQuestion();
          } else {
            closeReadline();
          }
          return;
        }

        const response = await hf.chatCompletion({
          model: MODEL,
          messages: [{ role: "user", content: safeQuestion }],
          max_tokens: 150,
          temperature: 0.7,
        });

        console.log("\n🤖 Réponse IA :");
        console.log(response.choices?.[0]?.message?.content ?? "Pas de réponse.");

        // In non-interactive mode (piped input), stdin closes after one question.
        if (process.stdin.isTTY) {
          askQuestion(); // boucle interactive
        } else {
          closeReadline();
        }
      } catch (error) {
        console.error("Erreur :", getErrorMessage(error));
        console.error(
          "Vérifie la clé HF_API_KEY et le modèle HF_MODEL dans .env (ou laisse le modèle par défaut gratuit)."
        );
        closeReadline();
      }
    });
  } catch (error) {
    console.error("Erreur readline :", getErrorMessage(error));
    closeReadline();
  }
}

process.on("unhandledRejection", (reason) => {
  console.error("Promesse non gérée :", getErrorMessage(reason));
  closeReadline();
});

process.on("uncaughtException", (error) => {
  console.error("Exception non gérée :", getErrorMessage(error));
  closeReadline();
  process.exit(1);
});

process.on("SIGINT", () => {
  console.log("\nArrêt demandé (Ctrl+C).");
  closeReadline();
  process.exit(0);
});

askQuestion();