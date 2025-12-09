"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Download, Loader, AlertCircle, CheckCircle2, Calendar, Award, Building2, User } from "lucide-react";
import { fetchAdmitCards } from "@/redux/slices/admitSlice";
import jsPDF from 'jspdf';

// Info Badge Component
function BadgeInfo({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="p-2 rounded-lg bg-white/10">
        <Icon className="w-5 h-5 text-indigo-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">
          {label}
        </p>
        <p className="text-white font-bold truncate">{value}</p>
      </div>
    </div>
  );
}

// Single Admit Card Component
function AdmitCardItem({ card, onDownload }) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleClick = async () => {
    setIsDownloading(true);
    await onDownload(card);
    setIsDownloading(false);
  };

  return (
    <div className="group relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

      {/* Card container */}
      <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hover:border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group-hover:-translate-y-1">
        {/* Top accent bar */}
        <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Card content */}
        <div className="p-6 lg:p-8">
          {/* Header section */}
          <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white">
                  {card.fullName}
                </h3>
              </div>
              <p className="text-sm text-gray-400 ml-13">
                Admit Card for Semester {card.semester}, {card.session}
              </p>
            </div>

            {/* Status badge */}
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-full">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span className="text-sm font-bold text-green-300">Active</span>
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 pb-6 border-b border-white/10">
            <BadgeInfo
              icon={Award}
              label="Registration Number"
              value={card.registrationNumber}
            />
            <BadgeInfo
              icon={Building2}
              label="University ID"
              value={card.universityId}
            />
            <BadgeInfo
              icon={Calendar}
              label="Session"
              value={card.session}
            />
            <BadgeInfo
              icon={Calendar}
              label="Semester"
              value={`Semester ${card.semester}`}
            />
          </div>

          {/* Additional info and actions */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="text-xs text-gray-500">
              Issued: <span className="text-gray-300 font-semibold">
                {new Date(card.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>

            {/* Download button */}
            <button
              onClick={handleClick}
              disabled={isDownloading}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 disabled:from-indigo-600/50 disabled:to-indigo-700/50 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download PDF
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom accent bar */}
        <div className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />
      </div>
    </div>
  );
}

export default function AdmitCardSection({ student }) {
  const dispatch = useDispatch();

  const { admitCards, loading, error } = useSelector((state) => state.admit);

  useEffect(() => {
    if (student?.studentId) {
      dispatch(fetchAdmitCards(student.studentId));
    }
  }, [student, dispatch]);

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

  const handleDownload = async (card) => {
    generatePDF(card);
  };

  return (
    <div className="mt-20 mb-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
            <Award className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Admit Cards
          </h2>
        </div>
        <p className="text-gray-400 font-medium">All your admit cards for different semesters</p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4">
            <Loader className="w-8 h-8 text-indigo-400 animate-spin" />
          </div>
          <p className="text-gray-300 font-semibold">Loading your admit cards...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-red-500/10 border-l-4 border-red-500/50 rounded-xl p-6 flex items-start gap-4 backdrop-blur">
            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-300 mb-1">Error Loading Admit Cards</h4>
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && (!admitCards || admitCards.length === 0) && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-l-4 border-amber-500/50 rounded-xl p-8 text-center backdrop-blur">
            <AlertCircle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-gray-200 mb-2">No Admit Cards Found</h4>
            <p className="text-gray-400">
              Your admit cards will appear here once they are generated by the administration.
            </p>
          </div>
        </div>
      )}

      {/* Admit Cards List */}
      {!loading && !error && admitCards && admitCards.length > 0 && (
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {admitCards.map((card) => (
              <AdmitCardItem
                key={card.admitCardId}
                card={card}
                onDownload={handleDownload}
              />
            ))}
          </div>

          {/* Summary */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Showing <span className="font-bold text-white">{admitCards.length}</span> admit card{admitCards.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}