
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Image } from "./models/Image.js";
import { Products } from "./models/Product.js";

dotenv.config();

const runSeed = async () => {
  try {
    await mongoose.connect("mongodb://proyecto:brisa123@cluster0-shard-00-00.q93wu6w.mongodb.net:27017,cluster0-shard-00-01.q93wu6w.mongodb.net:27017,cluster0-shard-00-02.q93wu6w.mongodb.net:27017/ecommerce-api?ssl=true&replicaSet=atlas-q93wu6w-shard-0&authSource=admin&retryWrites=true&w=majority");
    console.log("Conectado a la base de datos para el script...");

    const folderPath = path.join(process.cwd(), "temp", "images");
    
    if (!fs.existsSync(folderPath)) {
      console.log("❌ No se encontró la carpeta 'temp/images'. Verifica que exista y contenga las imágenes.");
      process.exit(1);
    }

     
      
    console.log(`Encontradas ${files.length} imágenes válidas para procesar.`);
    
    const files = fs.readdirSync(folderPath)
      .filter(file => !file.startsWith('.'))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
      
    console.log(`Encontradas ${files.length} imágenes válidas para procesar.`);

    const products = await Products.find({ deletedAt: null });

    for (let i = 0; i < files.length; i++) {
      const fileName = files[i];
      const filePath = path.join(folderPath, fileName);

      const data = fs.readFileSync(filePath);
      const ext = path.extname(fileName).toLowerCase();
      
      let contentType = "image/jpeg";
      if (ext === ".png") contentType = "image/png";
      if (ext === ".webp") contentType = "image/webp";
      if (ext === ".jpg") contentType = "image/jpeg";

      let imageDoc = await Image.findOne({ fileName });

      if (!imageDoc) {
        imageDoc = await Image.create({
          fileName,
          imageContent: {
            data,
            contentType,
          },
        });
        console.log(` Imagen subida a la BD: ${fileName} (ID: ${imageDoc._id})`);
      } else {
        console.log(` La imagen ${fileName} ya existía en la BD.`);
      }

      if (products[i]) {
        products[i].image = imageDoc._id.toString();
        await products[i].save();
        console.log(` Asociada correctamente al producto: ${products[i].name}`);
      } else {
        console.warn(` Advertencia: Hay más imágenes que productos disponibles para asociar en el índice ${i}.`);
      }
    }

    console.log("¡Proceso de carga finalizado con éxito!");
    process.exit(0);
  } catch (error) {
    console.error(" Error durante el proceso:", error);
    process.exit(1);
  }
};

runSeed();