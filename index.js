const fs = require('fs');
const convert = require('xml-js');
const protobuf = require('protobufjs');
// Charger la définition Protobuf à partir du fichier .proto
const root = protobuf.loadSync('employee.proto');

// Récupérer le type "Employees" défini dans employee.proto
const EmployeeList = root.lookupType('Employees');

// Création d'une liste d'employés en mémoire
const employees = [];

employees.push({
  id: 1,
  name: 'Ali',
  salary: 9000
});

employees.push({
  id: 2,
  name: 'Kamal',
  salary: 22000
});

employees.push({
  id: 3,
  name: 'Amal',
  salary: 23000
});
// Objet racine correspondant au message "Employees"
let jsonObject = {
  employee: employees
};

let jsonData = JSON.stringify(jsonObject);

// Options pour la conversion JSON -> XML
const options = {
  compact: true,
  ignoreComment: true,
  spaces: 0
};

// Conversion de l'objet JSON en XML
let xmlData = "<root>\n" + convert.json2xml(jsonObject, options) + "\n</root>";

<root>
  <employee>
    <id>1</id>
    <name>Ali</name>
    <salary>9000</salary>
  </employee>
  ...
</root>

// Encodage en Protobuf : vérification du schéma
let errMsg = EmployeeList.verify(jsonObject);
if (errMsg) {
  throw Error(errMsg);
}