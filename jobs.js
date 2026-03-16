const cities = require("./cities")

const cargos = [
"Lebensmittel",
"Maschinen",
"Stahl",
"Pakete",
"Medikamente",
"Elektronik"
]

const companies = [
"NordFood GmbH",
"SteelWorks AG",
"MediPharm Logistics",
"TechDistribution",
"GlobalRetail",
"CargoTrade"
]

function random(arr){
return arr[Math.floor(Math.random()*arr.length)]
}

function generateJobs(count){

const jobs=[]

for(let i=0;i<count;i++){

let from=random(cities)
let to=random(cities)

while(to===from){
to=random(cities)
}

const cargo=random(cargos)
const company=random(companies)

const pallets=Math.floor(Math.random()*25)+5

const price=pallets*80+Math.floor(Math.random()*500)

jobs.push({
id:Date.now()+i,
company:company,
cargo:cargo,
pallets:pallets,
from:from,
to:to,
price:price
})

}

return jobs

}

module.exports=generateJobs