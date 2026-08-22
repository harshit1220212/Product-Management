import dotenv from "dotenv"

dotenv.config({
  path : "./.env"
});

let TESTING = process.env.TESTING;

console.log("value :",  TESTING);

console.log(
  "start of awesome projects...."
);
