
import {
  PDFDocument,
  rgb,
  StandardFonts,
  PDFImage,
  PDFPage,
} from "pdf-lib";

import fs from "fs/promises";
import path from "path";
import QRCode from "qrcode";

export interface CertificatePdfInput {
  certificateId: string;
  studentName: string;
  programName: string;
  completionDate: string;
  issueDate: string;
  authorizedSignatory: string;
}

// --------------------------------------------------
// LOAD PNG IMAGES SAFELY
// --------------------------------------------------

async function loadPng(
  pdfDoc: PDFDocument,
  fileName: string
): Promise<PDFImage | null> {
  try {
    const imagePath = path.join(
      process.cwd(),
      "public",
      "images",
      fileName
    );

    const imageBytes = await fs.readFile(imagePath);

    return await pdfDoc.embedPng(imageBytes);
  } catch (error) {
    console.warn(`Could not load ${fileName}:`, error);
    return null;
  }
}

// --------------------------------------------------
// DRAW IMAGE WHILE PRESERVING ASPECT RATIO
// --------------------------------------------------

function drawImageContain(
  page: PDFPage,
  image: PDFImage,
  x: number,
  y: number,
  maxWidth: number,
  maxHeight: number
) {
  const scale = Math.min(
    maxWidth / image.width,
    maxHeight / image.height
  );

  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;

  page.drawImage(image, {
    x: x + (maxWidth - drawWidth) / 2,
    y: y + (maxHeight - drawHeight) / 2,
    width: drawWidth,
    height: drawHeight,
  });
}

// --------------------------------------------------
// DRAW CENTERED TEXT WITH AUTOMATIC SIZE ADJUSTMENT
// --------------------------------------------------

function drawCenteredText(
  page: PDFPage,
  text: string,
  font: any,
  maxSize: number,
  minSize: number,
  maxWidth: number,
  y: number,
  color: ReturnType<typeof rgb>
) {
  let size = maxSize;

  while (
    font.widthOfTextAtSize(text, size) > maxWidth &&
    size > minSize
  ) {
    size -= 0.5;
  }

  const textWidth = font.widthOfTextAtSize(text, size);

  page.drawText(text, {
    x: (page.getWidth() - textWidth) / 2,
    y,
    size,
    font,
    color,
  });
}

// --------------------------------------------------
// GENERATE CERTIFICATE PDF
// --------------------------------------------------

export async function generateCertificatePdf(
  input: CertificatePdfInput
): Promise<Uint8Array> {

  const pdfDoc = await PDFDocument.create();

  // Landscape A4
  const page = pdfDoc.addPage([842, 595]);

  const { width, height } = page.getSize();

  // --------------------------------------------------
  // FONTS
  // --------------------------------------------------

  const fontBold = await pdfDoc.embedFont(
    StandardFonts.HelveticaBold
  );

  const fontRegular = await pdfDoc.embedFont(
    StandardFonts.Helvetica
  );

  const fontOblique = await pdfDoc.embedFont(
    StandardFonts.HelveticaOblique
  );

  // --------------------------------------------------
  // COLORS
  // --------------------------------------------------

  const navy = rgb(8 / 255, 13 / 255, 27 / 255);

  const darkBlue = rgb(
    17 / 255,
    27 / 255,
    53 / 255
  );

  const electricBlue = rgb(
    59 / 255,
    130 / 255,
    246 / 255
  );

  const purple = rgb(
    139 / 255,
    92 / 255,
    246 / 255
  );

  const slateText = rgb(
    71 / 255,
    85 / 255,
    105 / 255
  );

  const lightBorder = rgb(
    226 / 255,
    232 / 255,
    240 / 255
  );

  const white = rgb(1, 1, 1);

  const softBg = rgb(
    248 / 255,
    250 / 255,
    252 / 255
  );

  // --------------------------------------------------
  // LOAD CERTIFICATE IMAGES
  // --------------------------------------------------

  const logoImage = await loadPng(pdfDoc, "logo.png");

  const sealImage = await loadPng(pdfDoc, "seal.png");

  const signatureImage = await loadPng(
    pdfDoc,
    "signature.png"
  );

  // --------------------------------------------------
  // GENERATE VERIFICATION QR CODE
  // --------------------------------------------------

  const siteUrl = (
    process.env.SITE_URL ||
    "https://bytesworld.vercel.app"
  ).replace(/\/$/, "");

  const verificationUrl =
    `${siteUrl}/verify/${encodeURIComponent(input.certificateId)}`;

  let qrImage: PDFImage | null = null;

  try {
    const qrBytes = await QRCode.toBuffer(
      verificationUrl,
      {
        type: "png",
        width: 300,
        margin: 2,
        errorCorrectionLevel: "H",
      }
    );

    qrImage = await pdfDoc.embedPng(qrBytes);
  } catch (error) {
    console.warn(
      "Could not generate certificate QR code:",
      error
    );
  }

  // --------------------------------------------------
  // BACKGROUND
  // --------------------------------------------------

  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: softBg,
  });

  // Outer frame
  page.drawRectangle({
    x: 24,
    y: 24,
    width: width - 48,
    height: height - 48,
    borderColor: navy,
    borderWidth: 2.5,
    color: white,
  });

  // Inner border
  page.drawRectangle({
    x: 34,
    y: 34,
    width: width - 68,
    height: height - 68,
    borderColor: lightBorder,
    borderWidth: 1,
  });

  // --------------------------------------------------
  // HEADER
  // --------------------------------------------------

  page.drawRectangle({
    x: 24,
    y: height - 118,
    width: width - 48,
    height: 94,
    color: navy,
  });

  // Blue accent strip
  page.drawRectangle({
    x: 24,
    y: height - 122,
    width: (width - 48) / 2,
    height: 4,
    color: electricBlue,
  });

  // Purple accent strip
  page.drawRectangle({
    x: 24 + (width - 48) / 2,
    y: height - 122,
    width: (width - 48) / 2,
    height: 4,
    color: purple,
  });

  // BytesWorld logo
  if (logoImage) {
    drawImageContain(
      page,
      logoImage,
      55,
      height - 106,
      190,
      68
    );
  } else {
    page.drawText("BytesWorld", {
      x: 60,
      y: height - 75,
      size: 24,
      font: fontBold,
      color: white,
    });
  }

  // Company tagline
  page.drawText(
    "Innovating Technology. Empowering Tomorrow.",
    {
      x: 60,
      y: height - 109,
      size: 8,
      font: fontRegular,
      color: rgb(
        148 / 255,
        163 / 255,
        184 / 255
      ),
    }
  );

  // Certificate ID
  const idLabel = `ID: ${input.certificateId}`;

  const idWidth = fontBold.widthOfTextAtSize(
    idLabel,
    10
  );

  page.drawText(idLabel, {
    x: width - 56 - idWidth,
    y: height - 74,
    size: 10,
    font: fontBold,
    color: rgb(
      147 / 255,
      197 / 255,
      253 / 255
    ),
  });

  // --------------------------------------------------
  // CERTIFICATE HEADING
  // --------------------------------------------------

  const heading = "CERTIFICATE OF COMPLETION";

  const headingWidth = fontBold.widthOfTextAtSize(
    heading,
    24
  );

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

  // --------------------------------------------------
  // STUDENT INFORMATION
  // --------------------------------------------------

  // Introduction
  drawCenteredText(
    page,
    "This certificate is proudly presented to",
    fontRegular,
    13,
    11,
    width - 100,
    height - 232,
    slateText
  );

  // Student name
  drawCenteredText(
    page,
    input.studentName,
    fontBold,
    32,
    19,
    width - 130,
    height - 278,
    darkBlue
  );

  // Underline
  page.drawLine({
    start: {
      x: 210,
      y: height - 292,
    },
    end: {
      x: width - 210,
      y: height - 292,
    },
    thickness: 1,
    color: lightBorder,
  });

  // Completion statement
  drawCenteredText(
    page,
    "in recognition of successfully completing the",
    fontRegular,
    13,
    11,
    width - 100,
    height - 328,
    slateText
  );

  // Program name
  drawCenteredText(
    page,
    input.programName,
    fontBold,
    20,
    13,
    width - 100,
    height - 362,
    electricBlue
  );

  // Achievement statement
  drawCenteredText(
    page,
    "This achievement reflects dedication, commitment, and a willingness to learn.",
    fontRegular,
    10,
    9,
    width - 100,
    height - 393,
    slateText
  );

  // Closing statement
  drawCenteredText(
    page,
    "We wish the recipient continued success in their professional journey.",
    fontRegular,
    10,
    9,
    width - 100,
    height - 410,
    slateText
  );

  // Completion and issue dates
  const dateText =
    `Completed on ${input.completionDate}  |  Issued on ${input.issueDate}`;

  drawCenteredText(
    page,
    dateText,
    fontRegular,
    10,
    8,
    width - 100,
    height - 435,
    slateText
  );

  // --------------------------------------------------
  // BOTTOM SECTION - VERIFICATION INFORMATION
  // --------------------------------------------------

  page.drawText("VERIFICATION", {
    x: 68,
    y: 122,
    size: 8.5,
    font: fontBold,
    color: slateText,
  });

  page.drawText(
    `Certificate ID: ${input.certificateId}`,
    {
      x: 68,
      y: 106,
      size: 10,
      font: fontBold,
      color: navy,
    }
  );

  page.drawText(
    `Verify online: /verify/${input.certificateId}`,
    {
      x: 68,
      y: 90,
      size: 9,
      font: fontRegular,
      color: slateText,
    }
  );

  // --------------------------------------------------
  // CERTIFICATE VERIFICATION QR CODE
  // --------------------------------------------------

  if (qrImage) {
    const qrSize = 58;

    page.drawImage(qrImage, {
      x: 300,
      y: 72,
      width: qrSize,
      height: qrSize,
    });

    const qrLabel = "SCAN TO VERIFY";

    const qrLabelWidth =
      fontBold.widthOfTextAtSize(qrLabel, 6.5);

    page.drawText(qrLabel, {
      x: 300 + (qrSize - qrLabelWidth) / 2,
      y: 63,
      size: 6.5,
      font: fontBold,
      color: slateText,
    });
  }

  // --------------------------------------------------
  // BYTESWORLD SEAL
  // --------------------------------------------------

  if (sealImage) {
    drawImageContain(
      page,
      sealImage,
      width / 2 - 42,
      64,
      84,
      84
    );
  } else {
    // Fallback seal
    page.drawCircle({
      x: width / 2,
      y: 106,
      size: 32,
      borderColor: purple,
      borderWidth: 2,
      color: rgb(
        245 / 255,
        243 / 255,
        1
      ),
    });

    page.drawCircle({
      x: width / 2,
      y: 106,
      size: 25,
      borderColor: electricBlue,
      borderWidth: 1,
    });

    const sealText = "VERIFIED";

    const sealWidth =
      fontBold.widthOfTextAtSize(sealText, 7.5);

    page.drawText(sealText, {
      x: width / 2 - sealWidth / 2,
      y: 103,
      size: 7.5,
      font: fontBold,
      color: darkBlue,
    });
  }

  // --------------------------------------------------
  // AUTHORIZED SIGNATURE
  // --------------------------------------------------

  if (signatureImage) {
    drawImageContain(
      page,
      signatureImage,
      width - 200,
      112,
      130,
      40
    );
  } else {
    // Text fallback
    const sigText = "BytesWorld";

    const sigWidth =
      fontOblique.widthOfTextAtSize(sigText, 18);

    page.drawText(sigText, {
      x: width - 139 - sigWidth / 2,
      y: 118,
      size: 18,
      font: fontOblique,
      color: darkBlue,
    });
  }

  // Signature line
  page.drawLine({
    start: {
      x: width - 210,
      y: 108,
    },
    end: {
      x: width - 68,
      y: 108,
    },
    thickness: 1,
    color: navy,
  });

  // Authorized signature label
  const authLabel = "Authorized Signature";

  const authWidth =
    fontBold.widthOfTextAtSize(authLabel, 8.5);

  page.drawText(authLabel, {
    x: width - 139 - authWidth / 2,
    y: 94,
    size: 8.5,
    font: fontBold,
    color: slateText,
  });

  // Signatory name / designation
  const signatoryWidth = fontRegular.widthOfTextAtSize(
    input.authorizedSignatory,
    9
  );

  page.drawText(input.authorizedSignatory, {
    x: width - 139 - signatoryWidth / 2,
    y: 80,
    size: 9,
    font: fontRegular,
    color: navy,
  });
  // --------------------------------------------------
  // SAVE PDF
  // --------------------------------------------------

  return await pdfDoc.save();
}
