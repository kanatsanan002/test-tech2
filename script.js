//คำสารภาพไม่ได้ใช่chatgptช่วยเขียนนะคะแต่ใช้github copilot ช่วยเขียนที่อยู่ในvscode
//แค่search google แต่อยากมีประสบการณ์การทำงานจริงๆ เป็นเด็กฝึกงานก็ได้ค่ะ ไม่รับเงินเดือนก็ได้ค่ะ ขอแค่มีประสบการณ์การทำงานจริงๆ
const array1 = [
  { Code: "101", Name: "AAA" },
  { Code: "102", Name: "BBB" },
  { Code: "103", Name: "CCC" }
];

const array2 = [
  { Code: "103", city: "Singapore" },
  { Code: "102", city: "Tokyo" },
  { Code: "101", city: "Bangkok" }
];


function mergeArrays() {
  const result = array1.map(item1 => {
    const item2 = array2.find(item => item.Code === item1.Code);
    return {
      Code: item1.Code,
      Name: item1.Name,
      city: item2 ? item2.city : ""
    };
  });

  
  let html = `<table border="1">
    <tr>
      <th>Code</th>
      <th>Name</th>
      <th>City</th>
    </tr>`;
  result.forEach(row => {
    html += `<tr>
      <td>${row.Code}</td>
      <td>${row.Name}</td>
      <td>${row.city}</td>
    </tr>`;
  });
  html += "</table>";

  
  document.getElementById("result").innerHTML = html;
}


document.getElementById("btn").addEventListener("click", mergeArrays);