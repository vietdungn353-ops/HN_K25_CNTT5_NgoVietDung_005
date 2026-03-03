let employeeList = [
    { id: 1, name: "Long", age: 23, salary: 200, position: "Developer" },
    { id: 2, name: "Hùng", age: 18, salary: 50, position: "Tester" },
    { id: 3, name: "Thái", age: 40, salary: 500, position: "Manager" },
    { id: 4, name: "Hiếu", age: 22, salary: 250, position: "Developer" },
    { id: 5, name: "An", age: 20, salary: 150, position: "Intern" },
    { id: 6, name: "Đại", age: 35, salary: 320, position: "Manager" }
];

const menu = () => {
    let choice = +prompt(`
    ====Menu====
    1. Thêm nhân viên
    2. Xóa nhân viên
    3. Hiển thị danh sách nhân viên
    4. Cập nhật thông tin nhân viên
    5. Tìm nhân viên
    6. Lọc nhân viên theo chức vụ
    7. Tính tổng lương cho công ty
    8. Sắp xếp nhân viên theo lương
    9. Tìm kiếm nhân viên theo khoảng lương
    10. Thoát
    `);
    return choice;
};

let checkNewId;
const addEmployee = () => {
    do {
        let newId = +prompt(`Hãy nhập ID của bạn:`);
        const checkId = () => {
            checkNewId = employeeList.some(i => i.id == newId)
            if (checkNewId) {
                alert(`ID đã tồn tại, vui lòng chọn ID khác`);
            }else{
                let newName = prompt(`Hãy nhập tên bạn muốn cập nhật`);

            }
            
        }
    } while (checkNewId);
}
const copyEmployeeList = [...employeeList];


const deleteEmployee = () => {
    let deleteName = prompt(`Bạn hãy nhập tên nhân viên muốn xóa`);
    let checkDeleteName = employeeList.every(i => i.name != deleteName);
    if (checkDeleteName) {
        alert(`Tên nhân viên không tồn tại`);
    } else {
        let deleteNameV2 = prompt(`Bạn chắc chắn muốn xóa nhân viên này không (Có || Không)`).trim().toLocaleLowerCase();
        if (deleteNameV2 == "có") {
            alert(`Xóa nhân viên thành công`);
            const funcionDelete = () => {
                let userAfterDelete = copyEmployeeList.find(i => i.name !== deleteName);
                copyEmployeeList.push(userAfterDelete);
            }
        } 
        if (deleteNameV2 == "không") {
            alert(`Nhân viên không bị xóa`);
        }
    }
}

const updateEmployee = () =>{
    let nameUpdate = prompt(`Hãy nhập tên bạn muốn xóa`);
    let checkNameUpdate = copyEmployeeList.some(i=>i.name === nameUpdate);
    if(checkNameUpdate){
        let userUpdate = copyEmployeeList.find(i=>i.name === nameUpdate)
        
        userUpdate.name = prompt(`Hãy nhập tên bạn muốn đổi`);
        userUpdate.salary = prompt(`Hãy nhập lương bạn muốn cập nhật`);
        userUpdate.position = prompt(`Hãy nhập chức vụ bạn muốn cập nhật`);
    } 
    userUpdate = {id: userUpdate.id, name: userUpdate.name, age: userUpdate.age, salary: userUpdate.salary, position: userUpdate.position};
    copyEmployeeList.push(userUpdate);
}

const  readPosition =()=>{
    let newReadPosition = prompt(`Bạn hãy nhập chức vụ `);
    let readEmployeePosition = copyEmployeeList.filter(i=>i.position == newReadPosition) 
    console.log(readEmployeePosition);
    
}
let sum = 0;
let sumSalary = ()=>{
    for(let i = 0; i< copyEmployeeList.length; i++){
        let P = copyEmployeeList[i]
        for(let j=0; j< 5; j++){
            if(j == 3){
                sum += P.salary;
            }
        }
    }
    console.log(`Tổng lương của công ty hiện tại là: ${sum} VNĐ`);
}
let flag ;
let convertSalary =()=>{
    for(let i = 0; i< copyEmployeeList.length; i++){
        for(let j=0; j< 5; j++){
            if(copyEmployeeList[j].salary<copyEmployeeList[j+1].salary){
                flag = copyEmployeeList[j];
                copyEmployeeList[j]=copyEmployeeList[j+1];
                copyEmployeeList[j+1]=flag;
            }
        }
    }
    console.log(`Danh sách hiện thi lương ${copyEmployeeList}`);
    
}





do {
    choice = menu();
    switch (choice) {
        case 1:
            addEmployee();
            break;
        case 2:
            deleteEmployee();
            break;
        case 3:
            console.log(copyEmployeeList);
            break;
        case 4:
            updateEmployee();
            break;
        case 5:

            break;
        case 6:
            readPosition();
            break;
        case 7:
            sumSalary();
            break;
        case 8:
            convertSalary();
            break;
        case 9:

            break;
        case 10:
            alert(`Tạm biệt`);
            break;
        default:
            alert(`Lựa chọn không hợp lệ. Vui lòng nhập lại`);
            break;
    }
} while (choice !== 10);
