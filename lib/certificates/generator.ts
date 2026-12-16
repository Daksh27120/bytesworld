import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export interface CertificatePdfInput {
  certificateId: string;
  studentName: string;
  programName: string;
  completionDate: string;
  issueDate: string;
  authorizedSignatory: string;
}

export async function generateCertificatePdf(
  input: CertificatePdfInput
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // Landscape A4
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const navy = rgb(8 / 255, 13 / 255, 27 / 255);
  const darkBlue = rgb(17 / 255, 27 / 255, 53 / 255);
  const electricBlue = rgb(59 / 255, 130 / 255, 246 / 255);
  const purple = rgb(139 / 255, 92 / 255, 246 / 255);
  const slateText = rgb(71 / 255, 85 / 255, 105 / 255);
  const lightBorder = rgb(226 / 255, 232 / 255, 240 / 255);
  const white = rgb(1, 1, 1);
  const softBg = rgb(248 / 255, 250 / 255, 252 / 255);

  // Clean paper background
  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: softBg,
  });

  // Outer dark navy frame
  page.drawRectangle({
    x: 24,
    y: 24,
    width: width - 48,
    height: height - 48,
    borderColor: navy,
    borderWidth: 2.5,
    color: white,
  });

  // Inner subtle border
  page.drawRectangle({
    x: 34,
    y: 34,
    width: width - 68,
    height: height - 68,
    borderColor: lightBorder,
    borderWidth: 1,
  });

  // Top header band
  page.drawRectangle({
    x: 24,
    y: height - 118,
    width: width - 48,
    height: 94,
    color: navy,
  });

  // Electric blue & purple accent strip below header
  page.drawRectangle({
    x: 24,
    y: height - 122,
    width: (width - 48) / 2,
    height: 4,
    color: electricBlue,
  });
  page.drawRectangle({
    x: 24 + (width - 48) / 2,
    y: height - 122,
    width: (width - 48) / 2,
    height: 4,
    color: purple,
  });

  // BytesWorld Brand Mark in header
  page.drawRectangle({
    x: 56,
    y: height - 90,
    width: 38,
    height: 38,
    color: darkBlue,
    borderColor: electricBlue,
    borderWidth: 1.5,
  });
  page.drawText("B", {
    x: 68,
    y: height - 78,
    size: 20,
    font: fontBold,
    color: white,
  });

  page.drawText("BytesWorld", {
    x: 108,
    y: height - 68,
    size: 22,
    font: fontBold,
    color: white,
  });

  page.drawText("Innovating Technology. Empowering Tomorrow.", {
    x: 108,
    y: height - 86,
    size: 9.5,
    font: fontRegular,
    color: rgb(148 / 255, 163 / 255, 184 / 255),
  });

  // Certificate ID badge on top right
  const idLabel = `ID: ${input.certificateId}`;
  const idWidth = fontBold.widthOfTextAtSize(idLabel, 10);
  page.drawText(idLabel, {
    x: width - 56 - idWidth,
    y: height - 74,
    size: 10,
    font: fontBold,
    color: rgb(147 / 255, 197 / 255, 253 / 255),
  });

  // Main heading: CERTIFICATE OF COMPLETION
  const heading = "CERTIFICATE OF COMPLETION";
  const headingWidth = fontBold.widthOfTextAtSize(heading, 24);
  page.drawText(heading, {
    x: (width - headingWidth) / 2,
    y: height - 178,
    size: 24,
    font: fontBold,
    color: navy,
  });

  // Accent divider
  page.drawRectangle({
    x: (width - 120) / 2,
    y: height - 194,
    width: 120,
    height: 3,
    color: electricBlue,
  });

  // Subtitle
  const sub1 = "This is to certify that";
  const sub1Width = fontRegular.widthOfTextAtSize(sub1, 13);
  page.drawText(sub1, {
    x: (width - sub1Width) / 2,
    y: height - 232,
    size: 13,
    font: fontRegular,
    color: slateText,
  });

  // Student Name
  const nameSize = input.studentName.length > 28 ? 26 : 32;
  const nameWidth = fontBold.widthOfTextAtSize(input.studentName, nameSize);
  page.drawText(input.studentName, {
    x: (width - nameWidth) / 2,
    y: height - 278,
    size: nameSize,
    font: fontBold,
    color: darkBlue,
  });

  // Line under student name
  page.drawLine({
    start: { x: 210, y: height - 292 },
    end: { x: width - 210, y: height - 292 },
    thickness: 1,
    color: lightBorder,
  });

  // Completion text
  const sub2 = "has successfully completed the practical requirements of the";
  const sub2Width = fontRegular.widthOfTextAtSize(sub2, 13);
  page.drawText(sub2, {
    x: (width - sub2Width) / 2,
    y: height - 328,
    size: 13,
    font: fontRegular,
    color: slateText,
  });

  // Program Name
  const progWidth = fontBold.widthOfTextAtSize(input.programName, 20);
  page.drawText(input.programName, {
    x: (width - progWidth) / 2,
    y: height - 362,
    size: 20,
    font: fontBold,
    color: electricBlue,
  });

  // Dates line
  const dateText = `Completed on ${input.completionDate}  |  Issued on ${input.issueDate}`;
  const dateWidth = fontRegular.widthOfTextAtSize(dateText, 11);
  page.drawText(dateText, {
    x: (width - dateWidth) / 2,
    y: height - 396,
    size: 11,
    font: fontRegular,
    color: slateText,
  });

  // Bottom verification & signature row
  // Left: Verification info
  page.drawText("VERIFICATION", {
    x: 68,
    y: 122,
    size: 8.5,
    font: fontBold,
    color: slateText,
  });
  page.drawText(`Certificate ID: ${input.certificateId}`, {
    x: 68,
    y: 106,
    size: 10,
    font: fontBold,
    color: navy,
  });
  page.drawText(`Verify online: /verify/${input.certificateId}`, {
    x: 68,
    y: 90,
    size: 9,
    font: fontRegular,
    color: slateText,
  });

  // Center decorative seal
  page.drawCircle({
    x: width / 2,
    y: 106,
    size: 32,
    borderColor: purple,
    borderWidth: 2,
    color: rgb(245 / 255, 243 / 255, 1),
  });
  page.drawCircle({
    x: width / 2,
    y: 106,
    size: 25,
    borderColor: electricBlue,
    borderWidth: 1,
  });
  const sealText = "VERIFIED";
  const sealWidth = fontBold.widthOfTextAtSize(sealText, 7.5);
  page.drawText(sealText, {
    x: width / 2 - sealWidth / 2,
    y: 103,
    size: 7.5,
    font: fontBold,
    color: darkBlue,
  });

  // Right: Authorized signature
  const sigText = "BytesWorld";
  const sigWidth = fontOblique.widthOfTextAtSize(sigText, 18);
  page.drawText(sigText, {
    x: width - 190 + (120 - sigWidth) / 2,
    y: 118,
    size: 18,
    font: fontOblique,
    color: darkBlue,
  });
  page.drawLine({
    start: { x: width - 210, y: 108 },
    end: { x: width - 68, y: 108 },
    thickness: 1,
    color: navy,
  });
  const authLabel = "Authorized Signature";
  const authWidth = fontBold.widthOfTextAtSize(authLabel, 8.5);
  page.drawText(authLabel, {
    x: width - 139 - authWidth / 2,
    y: 94,
    size: 8.5,
    font: fontBold,
    color: slateText,
  });
  const sigRoleWidth = fontRegular.widthOfTextAtSize(input.authorizedSignatory, 9);
  page.drawText(input.authorizedSignatory, {
    x: width - 139 - sigRoleWidth / 2,
    y: 80,
    size: 9,
    font: fontRegular,
    color: navy,
  });

  return pdfDoc.save();
}
