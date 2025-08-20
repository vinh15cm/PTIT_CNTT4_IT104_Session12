import React from 'react'
export default function StudentInfo() {
  const fullName: string = "Vu Hong Van";
  const age: number = 30;
  const isActive: boolean = true;
  const students: string[] = ["Thu", "Hoa", "Hong"];
  const new_student = {
    name: "Minh Thu",
    age: 25,
    address: "Ha Noi"
  }
  const course: string[] = ["python", "ReactJS", "C++"];
  const scores = [
    { name: "Hong Van", math: 9 },
    { name: "Hong Van", math: 8 },
    { name: "Hong Van", math: 7 },
  ];

  return (
    <>
      <div>
        hoc react co ban & ts !
        <p>Ho va ten: {fullName}, tuoi: {age}</p>
        <p>Danh sach sinh vien: {students.join(", ")}</p>
        <p>Thong tin sinh vien: {JSON.stringify(new_student)}</p>
        <p>Trang thai: {isActive ? "Dang hoat dong" : "Khong hoat dong"}</p>
        <p>Danh sach khoa hoc:</p>
        <ul>
          {course.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <p>Danh sach diem:</p>
        <ul>
          {scores.map((s, index) => (
            <li key={index}>{s.name} - {s.math}</li>
          ))}
        </ul>
      </div>
    </>
  )
}
