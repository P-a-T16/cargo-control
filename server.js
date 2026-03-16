const express = require("express");
const vehicles = require("./vehicles");
const generateJobs = require("./jobs");
const cities = require("./cities");

const app = express();

// erlaubt das Laden von HTML / CSS / JS Dateien
app.use(express.static(__dirname));

// Startseite
app.get("/", (req, res) => {
  res.send("CargoControl Server läuft");
});

// Jobs
app.get("/jobs", (req, res) => {
  const jobs = generateJobs(5);
  res.json(jobs);
});

// Städte
app.get("/cities", (req, res) => {
  res.json(cities);
});

// Fahrzeuge
app.get("/vehicles", (req, res) => {
  res.json(vehicles);
});

// Server starten
app.listen(3000, () => {
  console.log("CargoControl Server läuft auf Port 3000");
});