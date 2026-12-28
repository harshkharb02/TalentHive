import mongoose from "mongoose";

let connecting;

// Log only fixed categories. Driver messages may contain credentials and hostnames.
function category(error) {
  const code = error?.code ?? error?.cause?.code;
  if ([18, 8000].includes(code) || /auth(entication)? failed|bad auth/i.test(error.message)) return "authentication";
  if (error.name === "MongoParseError") return "uri-format";
  if (["ENOTFOUND", "EAI_AGAIN", "ENODATA"].includes(code)) return "dns";
  if (error.name === "MongooseServerSelectionError") return "server-selection";
  if (code === 13) return "permissions";
  return "connection";
}

export default async function dbConnection() {
  if (mongoose.connection.readyState === 1) return;
  const uri = process.env.DB_URL?.trim();
  if (!uri) throw new Error("Database configuration missing");
  if (!connecting) {
    connecting = (async () => {
      if (!/^mongodb(\+srv)?:\/\//i.test(uri)) {
        console.error("TalentHive database: missing-scheme");
        throw new Error("Invalid database configuration");
      }
      if (/[<>]/.test(uri)) {
        console.error("TalentHive database: placeholder-delimiters");
        throw new Error("Invalid database configuration");
      }
      try {
        await mongoose.connect(uri, {
          dbName: "Job_Portal", maxPoolSize: 5, serverSelectionTimeoutMS: 8000
        });
      } catch (error) {
        console.error("TalentHive database: " + category(error));
        throw new Error("Database unavailable");
      }
    })().finally(() => { connecting = undefined; });
  }
  return connecting;
}
