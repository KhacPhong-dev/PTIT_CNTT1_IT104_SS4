type Person = {
  name: string;
  age: number;
}
type Employee = {
    StaffMember: string;
    department: string;
}

type StaffMember = Person & Employee;

let staff: StaffMember = {
  name: "John Doe",
  age: 30,
  StaffMember: "John",
  department: "Engineering"
};
console.log(`Name: ${staff.name} ( ${staff.age} tuổi), Mã Nhân Viên: ${staff.StaffMember}, Phòng: ${staff.department}`);