const students = [
  {
    "id": "a936a301-67a0-4074-9edf-f6c7e987b3e6",
    "nis": "13508",
    "name": "Anandhita Syakira Hidayat",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "222f794d-2628-499f-a18a-584c4a8c09aa",
    "nis": "13518",
    "name": "Anisa Mulia",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "9d90b45a-a4e7-4f5c-8371-60c45852c730",
    "nis": "13561",
    "name": "Bernessa Rahadatul'aisy",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "a6216cd0-dfc5-4a7f-9e8a-003b723ff389",
    "nis": "13596",
    "name": "Dhea Anandasyafira",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "33b65128-c5aa-4d0e-b060-2faea9ebc305",
    "nis": "13597",
    "name": "Dhea Lucita",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "aecf06e7-cc70-47b6-80eb-9671f68903d1",
    "nis": "13637",
    "name": "Farius Cinta ",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "fcb4268b-b8e8-45e5-9c2e-150d90ffbdfc",
    "nis": "13667",
    "name": "Inggrid Nikita",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "85cb1faf-13ca-4c74-91f2-7e5013b29ff6",
    "nis": "13763",
    "name": "Mutiara Saniyyah",
    "class_id": "XI-C1",
    "created_at": null
  },
  {
    "id": "0b2dca23-59a8-45f6-8d40-32d869ed3e80",
    "nis": "13777",
    "name": "Nafisah Dzatir",
    "class_id": "XI-C1",
    "created_at": null
  }
    
]
const tbody = document.getElementById("data-siswa");

students.forEach((student, index) => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${index + 1}</td>
    <td>${student.nis}</td>
    <td>${student.name}</td>
    <td>${student.class_id}</td>
  `;

  tbody.appendChild(row);
});
