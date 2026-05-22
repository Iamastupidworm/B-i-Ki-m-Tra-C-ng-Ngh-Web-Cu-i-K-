let tongThuNhap = 0;
let tongGioLam = 0;

document.getElementById("jobForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Lấy dữ liệu
  const msv = document.getElementById("msv").value;
  const jobName = document.getElementById("jobName").value;
  const hours = parseFloat(document.getElementById("hours").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const thanhTien = hours * rate;

  // Cập nhật tổng
  tongThuNhap += thanhTien;
  tongGioLam += hours;

  // Xử lý chèn bảng (Lẻ: index 0 (đầu), Chẵn: index -1 (cuối))
  const tableBody = document.getElementById("tableBody");
  const rowIndex = msv % 2 !== 0 ? 0 : -1;
  const newRow = tableBody.insertRow(rowIndex);

  newRow.innerHTML = `
                <td>${msv}</td>
                <td>${jobName}</td>
                <td>${hours}</td>
                <td>${rate.toLocaleString()}</td>
                <td>${thanhTien.toLocaleString()}</td>
            `;

  // Hiển thị tổng thu nhập
  document.getElementById("totalIncome").innerText =
    tongThuNhap.toLocaleString();

  // Tính năng bổ sung: Cảnh báo nếu > 20h
  if (tongGioLam > 20) {
    alert(
      "Chú ý sức khỏe và việc học! Tổng giờ làm của bạn đã vượt quá 20 giờ.",
    );
  }

  // Reset form
  this.reset();
});
