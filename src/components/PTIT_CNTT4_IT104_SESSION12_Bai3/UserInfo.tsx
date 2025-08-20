import React from 'react'
import "./UserInfo.css"; 

type Gender = "Nam" | "Nữ" ;

interface User {
  fullName: string;
  gender: Gender;
  dob: string;     
  email: string;
  address: string;
}

export default function UserInfo() {
  const user: User = {
    fullName: "Nguyen Quoc Hung",
    gender: "Nam",
    dob: "03/12/2006",
    email: "hungyen@gmail.com",
    address: "Khoai Chau, Hung Yen",
  };

  return (
    <div className="user-info">
      <h2>Thông tin cá nhân</h2>
      <ul>
        <li>
          Họ và tên: <strong>{user.fullName}</strong>
        </li>
        <li>
          Giới tính: <strong>{user.gender}</strong>
        </li>
        <li>
          Ngày sinh: <strong>{user.dob}</strong>
        </li>
        <li>
          Email: <strong>{user.email}</strong>
        </li>
        <li>
          Địa chỉ: <strong>{user.address}</strong>
        </li>
      </ul>
    </div>
  );
}
 