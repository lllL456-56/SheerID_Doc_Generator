
import React from "react";

const students = [
  {
    id: "2026001",
    name: "张小明",
    gender: "男",
    age: 20,
    major: "计算机科学与技术",
    grade: "2024级",
    className: "计算机1班",
    phone: "13800000001",
    email: "student01@example.com",
  },
  {
    id: "2026002",
    name: "李小红",
    gender: "女",
    age: 19,
    major: "软件工程",
    grade: "2025级",
    className: "软件2班",
    phone: "13800000002",
    email: "student02@example.com",
  },
  {
    id: "2026003",
    name: "王小刚",
    gender: "男",
    age: 21,
    major: "电子信息工程",
    grade: "2023级",
    className: "电子1班",
    phone: "13800000003",
    email: "student03@example.com",
  },
  {
    id: "2026004",
    name: "陈小雨",
    gender: "女",
    age: 20,
    major: "工商管理",
    grade: "2024级",
    className: "工商2班",
    phone: "13800000004",
    email: "student04@example.com",
  },
  {
    id: "2026005",
    name: "赵子轩",
    gender: "男",
    age: 19,
    major: "机械工程",
    grade: "2025级",
    className: "机械1班",
    phone: "13800000005",
    email: "student05@example.com",
  },
];

export default function StudentInfoPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f6fa",
      padding: "35px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)"
      }}>
        <h1 style={{ color: "#1e293b", marginBottom: "8px" }}>
          学生基本信息表
        </h1>

        <p style={{ color: "#64748b", marginBottom: "25px" }}>
          学生基本资料管理（虚构测试数据）
        </p>

        <div style={{
          display: "flex",
          gap: "15px",
          marginBottom: "25px",
          flexWrap: "wrap"
        }}>
          <div style={statStyle}>
            <span>学生总人数</span>
            <strong>{students.length}</strong>
          </div>
          <div style={statStyle}>
            <span>男生人数</span>
            <strong>{students.filter(s => s.gender === "男").length}</strong>
          </div>
          <div style={statStyle}>
            <span>女生人数</span>
            <strong>{students.filter(s => s.gender === "女").length}</strong>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: "950px"
          }}>
            <thead>
              <tr style={{ background: "#eff6ff" }}>
                {["学号", "姓名", "性别", "年龄", "专业", "年级", "班级", "联系电话", "邮箱"].map(item => (
                  <th key={item} style={thStyle}>{item}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td style={tdStyle}>{student.id}</td>
                  <td style={tdStyle}>{student.name}</td>
                  <td style={tdStyle}>{student.gender}</td>
                  <td style={tdStyle}>{student.age}</td>
                  <td style={tdStyle}>{student.major}</td>
                  <td style={tdStyle}>{student.grade}</td>
                  <td style={tdStyle}>{student.className}</td>
                  <td style={tdStyle}>{student.phone}</td>
                  <td style={tdStyle}>{student.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{
          marginTop: "20px",
          color: "#94a3b8",
          fontSize: "13px"
        }}>
          注：以上全部为虚构测试数据，仅用于页面功能测试。
        </p>
      </div>
    </div>
  );
}

const statStyle = {
  flex: "1",
  minWidth: "150px",
  padding: "20px",
  background: "#eff6ff",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  color: "#64748b"
};

const thStyle = {
  padding: "14px 10px",
  border: "1px solid #e2e8f0",
  color: "#334155",
  fontSize: "13px",
  textAlign: "center",
  whiteSpace: "nowrap"
};

const tdStyle = {
  padding: "14px 10px",
  border: "1px solid #e2e8f0",
  color: "#475569",
  fontSize: "13px",
  textAlign: "center",
  whiteSpace: "nowrap"
};
