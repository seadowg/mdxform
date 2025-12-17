const fs = require('node:fs');

const file = process.argv[2]
const name = process.argv[3]
fs.readFile(file, 'utf8', (err, data) => {
  const lines = data.split('\n');
  const questions = lines.map(line => {
	  const parts = line.split("-")[1].split("?");
	  return {
		  label: parts[0].trim(),
		  choices: parts[1].trim().split("/")
	  }
  });
  
  const xml = createXML(questions);
  console.log(xml)
});

function createXML(questions) {
	var string = ""
	string +=("<?xml version=\"1.0\"?>");
	string +=("<h:html xmlns=\"http://www.w3.org/2002/xforms\" xmlns:h=\"http://www.w3.org/1999/xhtml\" xmlns:orx=\"http://openrosa.org/xforms\" xmlns:xsd=\"http://www.w3.org/2001/XMLSchema\">");
	string +=("<h:head>");
	string +=(`<h:title>${name}</h:title>`);
	string +=("<model>");
	string +=("<instance>");
	string +=(`<data id="${name}" orx:version="1">`);
	questions.forEach((question, index) => {
		string +=(`<question${index}/>`)
	});
	string +=("<meta>")
	string +=("<instanceID/>")
	string +=("</meta>")
	string +=("</data>")
	string +=("</instance>")
	questions.forEach((question, index) => {
			string +=(`<bind nodeset="/data/question${index}" type="string"/>`)
	});
	string +=(`<bind jr:preload="uid" nodeset="/data/meta/instanceID" readonly="true()" type="string"/>`)
	string +=("</model>")
	string +=("</h:head>")
	string +=("<h:body>")
	questions.forEach((question, index) => {
		if (question.choices.length == 1) {
			string +=(`<input ref="/data/question${index}">`)
			string +=(`<label>${question.label}?</label>`)
			string +=(`</input>`)  
		} else {
			string +=(`<select1 ref="/data/question${index}">`)
			string +=(`<label>${question.label}?</label>`)
			
			question.choices.forEach(choice => {
				string +=("<item>")
				string +=(`<label>${choice}</label>`)
				string +=(`<value>${choice}</value>`)
				string +=("</item>")
			});
			string +=(`</select1>`)
		}
	});
	string +=("</h:body>")
	string +=("</h:html>")
	
	return string
}