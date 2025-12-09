import jsPDF from "jspdf";

const generatePDF = (student, enrollment) => {
  if (!enrollment || !student) return;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Add a subtle background color
  doc.setFillColor(245, 247, 250);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // ==================== HEADER SECTION ====================
  // Top border line
  doc.setDrawColor(76, 175, 80); // Green color
  doc.setLineWidth(0.5);
  doc.line(10, 8, pageWidth - 10, 8);

  // University Name - Bold and centered
  doc.setFontSize(18);
  doc.setTextColor(30, 50, 80); // Dark blue
  doc.setFont("helvetica", "bold");
  doc.text("PATUAKHALI SCIENCE AND TECHNOLOGY UNIVERSITY", pageWidth / 2, 18, {
    align: "center",
  });

  // University details - smaller text
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 80, 80);
  doc.text("Dumki, Patuakhali, Bangladesh", pageWidth / 2, 25, {
    align: "center",
  });
  doc.text("www.pstu.ac.bd | Phone: +880-1234-567890", pageWidth / 2, 31, {
    align: "center",
  });

  // Divider line
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(10, 36, pageWidth - 10, 36);

  // Document title
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(76, 175, 80); // Green
  doc.text("ENROLLMENT FEE INVOICE", 10, 48);

  // Invoice metadata on the right
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text(
    `Invoice Date: ${new Date().toLocaleDateString()}`,
    pageWidth - 10,
    48,
    { align: "right" }
  );
  doc.text(
    `Transaction ID: ${enrollment.transactionId}`,
    pageWidth - 10,
    54,
    { align: "right" }
  );

  // ==================== STUDENT INFORMATION SECTION ====================
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 50, 80);
  doc.text("STUDENT INFORMATION", 10, 68);

  // Student info box background
  doc.setFillColor(230, 245, 240);
  doc.rect(10, 72, (pageWidth - 20) / 2, 60, "F");
  doc.setDrawColor(76, 175, 80);
  doc.setLineWidth(0.3);
  doc.rect(10, 72, (pageWidth - 20) / 2, 60);

  // Student details in left column
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(50, 50, 50);
  let yPos = 78;
  const details = [
    `University ID: ${student.universityId}`,
    `Registration Number: ${student.registrationNumber}`,
    `Full Name: ${student.fullName}`,
    `Email: ${student.email}`,
    `Phone: ${student.phoneNumber}`,
  ];

  details.forEach((detail) => {
    doc.text(detail, 13, yPos);
    yPos += 6;
  });

  // Academic details in right column
  doc.setFillColor(240, 248, 245);
  doc.rect(10 + (pageWidth - 20) / 2, 72, (pageWidth - 20) / 2, 60, "F");
  doc.setDrawColor(76, 175, 80);
  doc.rect(10 + (pageWidth - 20) / 2, 72, (pageWidth - 20) / 2, 60);

  yPos = 78;
  const academicDetails = [
    `Faculty: ${student.faculty}`,
    `Semester: ${student.semester}`,
    `Session: ${student.session}`,
    `Hall: ${student.hall}`,
    `Status: Active`,
  ];

  academicDetails.forEach((detail) => {
    doc.text(detail, 13 + (pageWidth - 20) / 2, yPos);
    yPos += 6;
  });

  // ==================== PAYMENT DETAILS SECTION ====================
  yPos = 142;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 50, 80);
  doc.text("PAYMENT DETAILS", 10, yPos);

  // Payment details box
  yPos += 8;
  doc.setFillColor(245, 253, 240);
  doc.rect(10, yPos, pageWidth - 20, 50, "F");
  doc.setDrawColor(76, 175, 80);
  doc.setLineWidth(0.5);
  doc.rect(10, yPos, pageWidth - 20, 50);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(50, 50, 50);

  yPos += 6;
  doc.text(`Transaction ID: ${enrollment.transactionId}`, 13, yPos);
  yPos += 7;
  doc.text(`Request Time: ${new Date(enrollment.requestTime).toLocaleString()}`, 13, yPos);
  yPos += 7;

  // Total amount highlighted
  doc.setFont("helvetica", "bold");
  doc.setTextColor(76, 175, 80);
  doc.setFontSize(11);
  doc.text(`Total Amount: ৳${enrollment.totalAmount.toLocaleString("en-BD")}`, 13, yPos);

  yPos += 7;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(50, 50, 50);
  doc.setFontSize(10);
  const paymentStatus = enrollment.isPaid ? "PAID" : "PENDING";
  const statusColor = enrollment.isPaid ? [76, 175, 80] : [255, 152, 0];
  doc.setTextColor(...statusColor);
  doc.text(`Payment Status: ${paymentStatus}`, 13, yPos);

  yPos += 7;
  doc.setTextColor(50, 50, 50);
  doc.text(
    `Payment Verified: ${
      enrollment.paymentVerifiedAt
        ? new Date(enrollment.paymentVerifiedAt).toLocaleString()
        : "N/A"
    }`,
    13,
    yPos
  );

  // ==================== FOOTER SECTION ====================
  yPos = pageHeight - 30;

  // Bottom border line
  doc.setDrawColor(76, 175, 80);
  doc.setLineWidth(0.5);
  doc.line(10, yPos, pageWidth - 10, yPos);

  // Footer text
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text(
    "This is an official document from Patuakhali Science and Technology University.",
    pageWidth / 2,
    yPos + 5,
    { align: "center" }
  );
  doc.text(
    "For verification, please visit: www.pstu.ac.bd/enrollment",
    pageWidth / 2,
    yPos + 10,
    { align: "center" }
  );
  doc.text(
    `Generated on: ${new Date().toLocaleString()}`,
    pageWidth / 2,
    yPos + 15,
    { align: "center" }
  );

  // Save PDF with formatted filename
  const filename = `PSTU_EnrollmentInvoice_${student.universityId}_${new Date().getTime()}.pdf`;
  doc.save(filename);
};

export default generatePDF;