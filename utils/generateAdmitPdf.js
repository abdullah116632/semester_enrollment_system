  import jsPDF from 'jspdf';
  
  const generatePDF = (card) => {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Set colors
    const primaryColor = [51, 65, 133]; // Indigo
    const secondaryColor = [99, 102, 241]; // Light indigo
    const darkColor = [31, 41, 55]; // Dark gray
    const lightGray = [209, 213, 219]; // Light gray

    // Page dimensions
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Background
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, pageWidth, pageHeight, 'F');

    // Top gradient bar
    pdf.setFillColor(51, 65, 133);
    pdf.rect(0, 0, pageWidth, 8, 'F');

    // Header section with university name
    pdf.setFillColor(248, 249, 250);
    pdf.rect(0, 8, pageWidth, 50, 'F');

    // University name
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    pdf.setTextColor(51, 65, 133);
    pdf.text('PATUAKHALI SCIENCE AND TECHNOLOGY UNIVERSITY', pageWidth / 2, 22, { align: 'center' });

    // Subtitle
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(107, 114, 128);
    pdf.text('Official Admit Card', pageWidth / 2, 30, { align: 'center' });

    // Card ID
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(156, 163, 175);
    pdf.text(`Card ID: ${card.admitCardId}`, pageWidth / 2, 37, { align: 'center' });

    // Issued date
    const issueDate = new Date(card.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    pdf.text(`Issued: ${issueDate}`, pageWidth / 2, 44, { align: 'center' });

    // Main content section
    let yPosition = 65;

    // Student name section
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(16);
    pdf.setTextColor(31, 41, 55);
    pdf.text(`${card.fullName}`, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 12;

    // Divider line
    pdf.setDrawColor(99, 102, 241);
    pdf.setLineWidth(0.5);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 8;

    // Information boxes
    const boxHeight = 12;
    const boxMargin = 20;
    const boxWidth = (pageWidth - 40) / 2;

    // Box styling function
    const drawInfoBox = (label, value, x, y) => {
      // Box background
      pdf.setFillColor(248, 249, 250);
      pdf.rect(x, y, boxWidth, boxHeight, 'F');

      // Box border
      pdf.setDrawColor(209, 213, 219);
      pdf.setLineWidth(0.3);
      pdf.rect(x, y, boxWidth, boxHeight);

      // Label
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(107, 114, 128);
      pdf.text(label, x + 4, y + 4);

      // Value
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(11);
      pdf.setTextColor(31, 41, 55);
      pdf.text(value, x + 4, y + 9.5);
    };

    // Draw information boxes
    drawInfoBox('University ID', card.universityId, boxMargin, yPosition);
    drawInfoBox('Registration Number', card.registrationNumber, boxMargin + boxWidth + 5, yPosition);
    yPosition += 15;

    drawInfoBox('Session', card.session, boxMargin, yPosition);
    drawInfoBox('Semester', `Semester ${card.semester}`, boxMargin + boxWidth + 5, yPosition);
    yPosition += 20;

    // Status section
    pdf.setFillColor(34, 197, 94);
    pdf.rect(boxMargin, yPosition, pageWidth - 40, 10, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor(255, 255, 255);
    pdf.text('✓ ACTIVE', pageWidth / 2, yPosition + 6.5, { align: 'center' });
    yPosition += 18;

    // Important notes
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    pdf.setTextColor(51, 65, 133);
    pdf.text('Important Information:', boxMargin, yPosition);
    yPosition += 6;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(75, 85, 99);

    const notes = [
      '• This is an official admit card issued by PSTU.',
      '• Keep this card safe for future reference.',
      '• Present this card during examinations and at university events.',
      '• For any discrepancies, contact the Academic Affairs Office.'
    ];

    notes.forEach((note) => {
      pdf.text(note, boxMargin + 5, yPosition);
      yPosition += 5;
    });

    yPosition += 8;

    // Footer section
    pdf.setDrawColor(99, 102, 241);
    pdf.setLineWidth(0.5);
    pdf.line(boxMargin, yPosition, pageWidth - boxMargin, yPosition);
    yPosition += 8;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(107, 114, 128);
    pdf.text('Patuakhali Science and Technology University', pageWidth / 2, yPosition, { align: 'center' });
    pdf.text('Authorized by: Office of the Registrar', pageWidth / 2, yPosition + 5, { align: 'center' });

    // Bottom gradient bar
    pdf.setFillColor(51, 65, 133);
    pdf.rect(0, pageHeight - 8, pageWidth, 8, 'F');

    // Download the PDF
    pdf.save(`AdmitCard_${card.universityId}_Sem${card.semester}.pdf`);
  };