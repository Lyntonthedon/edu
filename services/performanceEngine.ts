
import { Student, ExamRecord } from "../types";

export const getLocalPerformanceInsight = (student: Student, exams: ExamRecord[]): string => {
  if (exams.length === 0) return "No exam data available for analysis.";

  const subjectAverages = exams.reduce((acc, exam) => {
    const percentage = (exam.score / exam.maxScore) * 100;
    if (!acc[exam.subject]) acc[exam.subject] = [];
    acc[exam.subject].push(percentage);
    return acc;
  }, {} as Record<string, number[]>);

  const stats = Object.entries(subjectAverages).map(([subject, scores]) => ({
    subject,
    avg: (scores as number[]).reduce((a, b) => a + b, 0) / (scores as number[]).length
  }));

  const strengths = stats.filter(s => s.avg >= 75).map(s => s.subject);
  const weaknesses = stats.filter(s => s.avg < 50).map(s => s.subject);
  const opportunities = stats.filter(s => s.avg >= 50 && s.avg < 75).map(s => s.subject);

  let report = `DETAILED ACADEMIC ANALYSIS FOR ${student.name.toUpperCase()}\n`;
  report += `==========================================\n\n`;

  report += `STRENGTHS:\n`;
  report += strengths.length > 0 
    ? strengths.map(s => `• Excellent proficiency in ${s}. Maintain this momentum.`).join('\n')
    : "• No specific high-distinction areas identified yet.";

  report += `\n\nWEAKNESSES:\n`;
  report += weaknesses.length > 0
    ? weaknesses.map(s => `• Critical attention needed in ${s}. Review fundamental concepts.`).join('\n')
    : "• No critical failing areas identified. Good core stability.";

  report += `\n\nOPPORTUNITIES:\n`;
  report += opportunities.length > 0
    ? opportunities.map(s => `• Potential for growth in ${s}. Targeted practice could yield a Grade A.`).join('\n')
    : "• All subjects are currently either at peak performance or require critical intervention.";

  report += `\n\nOFFICIAL RECOMMENDATION:\n`;
  if (weaknesses.length > 0) {
    report += `Assign 1-on-1 remedial sessions for ${weaknesses.join(', ')}. `;
  } else if (strengths.length === stats.length) {
    report += `Student is a top performer. Consider enrollment in advanced placement or leadership roles. `;
  } else {
    report += `Focus on consistency across all learning areas to improve the overall mean grade. `;
  }

  return report;
};
