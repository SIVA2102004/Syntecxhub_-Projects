import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency, formatDate } from './helpers';

/**
 * Export expenses array as a CSV file download.
 * @param {Array} expenses - list of expense objects
 */
export const exportToCSV = (expenses) => {
  if (expenses.length === 0) return;

  const headers = ['Title', 'Amount (₹)', 'Category', 'Date'];
  const rows = expenses.map((e) => [
    `"${e.title.replace(/"/g, '""')}"`,
    e.amount.toFixed(2),
    e.category,
    e.date,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((r) => r.join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expenses_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Generate and download a PDF expense report.
 * @param {Array} expenses - list of expense objects
 * @param {number} totalExpenses - grand total amount
 */
export const downloadPDF = (expenses, totalExpenses) => {
  if (expenses.length === 0) return;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Header
  doc.setFillColor(124, 58, 237);
  doc.rect(0, 0, 210, 38, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('💸 ExpenseIQ', 14, 20);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text('Expense Report', 14, 30);

  // Date generated
  doc.setTextColor(200, 190, 255);
  doc.setFontSize(9);
  doc.text(
    `Generated: ${new Date().toLocaleString('en-IN')}`,
    196,
    30,
    { align: 'right' }
  );

  // Summary box
  doc.setTextColor(50, 20, 100);
  doc.setFillColor(243, 240, 255);
  doc.roundedRect(14, 44, 182, 18, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Total Expenses: ${formatCurrency(totalExpenses)}`, 20, 53);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${expenses.length} transactions`, 150, 53);

  // Table
  autoTable(doc, {
    startY: 68,
    head: [['#', 'Title', 'Category', 'Date', 'Amount']],
    body: expenses.map((e, i) => [
      i + 1,
      e.title,
      e.category,
      formatDate(e.date),
      formatCurrency(e.amount),
    ]),
    headStyles: {
      fillColor: [124, 58, 237],
      textColor: 255,
      fontStyle: 'bold',
      fontSize: 10,
    },
    bodyStyles: { fontSize: 9, textColor: [30, 10, 60] },
    alternateRowStyles: { fillColor: [248, 245, 255] },
    columnStyles: {
      0: { cellWidth: 12, halign: 'center' },
      4: { halign: 'right', fontStyle: 'bold' },
    },
    margin: { left: 14, right: 14 },
    styles: { lineColor: [220, 210, 250], lineWidth: 0.3 },
  });

  doc.save(`expense_report_${new Date().toISOString().split('T')[0]}.pdf`);
};
