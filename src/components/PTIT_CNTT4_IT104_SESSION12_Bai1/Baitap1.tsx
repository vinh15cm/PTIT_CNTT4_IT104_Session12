import React from 'react'

export default function ListCourse() {
    const courses:string[]=["HTML","CSS","Javascript","ReactJS"]
  return (
    <div>
      <h1>Baitap1</h1>
      <h3>Danh sach khoa hoc</h3>
      <ol>
        {courses.map((course,index)=>(
            <li key={index}>{course}</li>
        ))}
      </ol>

    </div>
  )
}
