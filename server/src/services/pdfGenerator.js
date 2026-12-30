import PDFDocument from 'pdfkit';
import { PassThrough } from 'stream';

/**
 * Sanitizes a segment for use inside an HTTP Content-Disposition filename.
 */
function sanitizeFilenameSegment(value, fallback = 'Client', maxLen = 40) {
  const cleaned = String(value || '')
    .trim()
    .replace(/\([^)]*\)/g, '') // drop parenthetical subtitles like "(Build Your Business from Scratch)"
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, maxLen)
    .replace(/_+$/g, '');
  return cleaned || fallback;
}

/**
 * Builds a clean personalized filename using Business Name and Package Name.
 * Example: DigiBuddy4U_Acme_Foods_Expansion_Package.pdf
 */
export function buildPersonalizedPdfFilename(businessName, packageName) {
  const pkgSeg = sanitizeFilenameSegment(packageName, 'Package', 32);
  if (!businessName || !String(businessName).trim()) {
    return `DigiBuddy4U_${pkgSeg}_Package.pdf`;
  }
  const bizSeg = sanitizeFilenameSegment(businessName, 'Client', 40);
  return `DigiBuddy4U_${bizSeg}_${pkgSeg}_Package.pdf`;
}

/**
 * Renders an individual branded DigiBuddy4U PDF (optionally personalized) into a PDFDocument stream.
 * @param {Object} pkg - The package document
 * @param {Stream} outputStream - Writable stream (Express response or PassThrough buffer collector)
 * @param {Object} [options] - Optional personalization metadata
 * @param {string} [options.businessName] - Customer business name
 * @param {string} [options.whatsappNumber] - Customer WhatsApp number
 */
export function generatePackagePDF(pkg, outputStream, options = {}) {
  const businessName = String(options.businessName || '').trim();
  const whatsappNumber = String(options.whatsappNumber || '').trim();
  const isPersonalized = Boolean(businessName);

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 40, bottom: 50, left: 45, right: 45 },
    bufferPages: true,
    info: {
      Title: isPersonalized
        ? `DigiBuddy4U - ${pkg.name} Package for ${businessName}`
        : `DigiBuddy4U - ${pkg.name} Package`,
      Author: 'DigiBuddy4U',
      Subject: `${pkg.name} Package Specification`,
    },
  });

  doc.pipe(outputStream);

  const colors = {
    navyDark: '#071A38',
    navyMedium: '#0C254E',
    navyLight: '#14356B',
    blueElectric: '#0866F5',
    cyan: '#18D5E8',
    yellow: '#FFC629',
    textDark: '#172033',
    textMuted: '#52627A',
    bgLight: '#F5F8FC',
    border: '#E2E8F0',
    white: '#FFFFFF',
    green: '#10B981',
  };

  const drawBox = (x, y, w, h, bg, radius = 6) => {
    doc.save();
    doc.roundedRect(x, y, w, h, radius).fill(bg);
    doc.restore();
  };

  // Header banner on first page
  doc.rect(0, 0, 595.28, 120).fill(colors.navyDark);

  // Brand name
  doc.font('Helvetica-Bold').fontSize(22).fillColor(colors.white).text('DigiBuddy', 45, 28, { continued: true });
  doc.fillColor(colors.yellow).text('4U');

  doc.font('Helvetica').fontSize(9).fillColor(colors.cyan).text('YOUR DIGITAL GROWTH PARTNER', 45, 54);
  doc.font('Helvetica').fontSize(8).fillColor('#CBD5E1').text('+91 63524 78028  |  info@digibuddy4u.com  |  Ahmedabad, India', 45, 68);
  doc.font('Helvetica').fontSize(7.5).fillColor('#94A3B8').text('Office 716, 7th Floor, Shivalik Shilp, Sanidhya, Ahmedabad, Gujarat 380058', 45, 81);

  // Right-side badge
  doc.save();
  doc.roundedRect(395, 32, 155, 26, 13).fill('#0C254E');
  doc.font('Helvetica-Bold').fontSize(8).fillColor(colors.cyan).text(
    isPersonalized ? 'PERSONALIZED BROCHURE' : 'OFFICIAL SPECIFICATION',
    402,
    41,
    { width: 141, align: 'center' }
  );
  doc.restore();

  const generatedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.font('Helvetica').fontSize(7.5).fillColor('#CBD5E1').text(
    `Date: ${generatedDate}`,
    395,
    66,
    { width: 155, align: 'center' }
  );

  let currentY = 132;

  // Personalized "Prepared Exclusively For" banner
  if (isPersonalized) {
    drawBox(45, currentY, 505.28, 42, '#EFF6FF', 8);
    doc.save();
    doc.roundedRect(45, currentY, 505.28, 42, 8).lineWidth(1).strokeColor('#93C5FD').stroke();
    doc.rect(45, currentY, 5, 42).fill(colors.blueElectric);
    doc.restore();

    doc.font('Helvetica-Bold').fontSize(7.5).fillColor(colors.blueElectric).text(
      'PREPARED EXCLUSIVELY FOR',
      60,
      currentY + 9
    );
    doc.font('Helvetica-Bold').fontSize(13).fillColor(colors.navyDark).text(
      businessName,
      60,
      currentY + 20,
      { width: 320, lineBreak: false, ellipsis: true }
    );

    if (whatsappNumber) {
      doc.font('Helvetica').fontSize(7.5).fillColor(colors.textMuted).text(
        `WhatsApp: ${whatsappNumber}`,
        385,
        currentY + 16,
        { width: 155, align: 'right' }
      );
    }

    currentY += 52;
  }

  // Package Header Box
  drawBox(45, currentY, 505.28, 62, colors.bgLight, 8);
  doc.save();
  doc.roundedRect(45, currentY, 505.28, 62, 8).lineWidth(0.75).strokeColor(colors.border).stroke();
  doc.restore();

  doc.font('Helvetica-Bold').fontSize(16.5).fillColor(colors.navyDark).text(`${pkg.name} Package`, 60, currentY + 12, { width: 475, lineBreak: false, ellipsis: true });

  const priceLine = pkg.priceDisplay || `₹${Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}`;
  doc.font('Helvetica-Bold').fontSize(13).fillColor(colors.blueElectric).text(priceLine, 60, currentY + 36, { continued: true });

  if (pkg.minimumCommitment) {
    doc.font('Helvetica').fontSize(9).fillColor(colors.textMuted).text(`  •  ${pkg.minimumCommitment}`, { continued: true });
  }
  if (pkg.billingType) {
    doc.font('Helvetica').fontSize(8.5).fillColor(colors.textDark).text(`  •  ${pkg.billingType}`);
  } else {
    doc.text('');
  }

  currentY += 76;

  // Section 1: Core Deliverables Matrix
  doc.font('Helvetica-Bold').fontSize(11.5).fillColor(colors.navyDark).text('1. Package Deliverables & Scope', 45, currentY);
  currentY += 16;

  const deliverables = [
    { label: 'Platforms Covered', value: (pkg.platforms || []).join(', ') },
    { label: 'Reels / Video Content', value: `${pkg.reelsCount || ''} ${pkg.reelsDetails ? '— ' + pkg.reelsDetails : ''}`.trim() },
    { label: 'Posts / Creatives', value: `${pkg.postsCount || ''} ${pkg.postsDetails ? '— ' + pkg.postsDetails : ''}`.trim() },
    { label: 'Shoots & Production', value: `${pkg.shootsCount || 'Not included'} ${pkg.shootsDetails ? '— ' + pkg.shootsDetails : ''}`.trim() },
  ];

  if (pkg.influencerReels && pkg.influencerReels !== 'Not included') {
    deliverables.push({ label: 'Influencer Collaborations', value: pkg.influencerReels });
  }

  deliverables.push(
    { label: 'Copywriting & Hashtags', value: pkg.captionsAndHashtags || 'Captions & targeted hashtags for all content' },
    { label: 'Content Calendar', value: pkg.contentCalendar || 'Monthly planning schedule' },
    { label: 'Audit / Strategy', value: pkg.competitorCaseStudy || 'Strategy alignment included' },
    { label: 'Meta Paid Advertising', value: `${pkg.metaAds || 'Not included'}${pkg.minSuggestedAdBudget ? ' (Suggested: ' + pkg.minSuggestedAdBudget + ')' : ''}` },
    { label: 'Creative Revisions', value: pkg.revisions || 'Included before publishing' },
    { label: 'Reporting & Reviews', value: pkg.reporting || 'Performance summary report' }
  );

  const rowHeight = isPersonalized ? 23 : 25;
  deliverables.forEach((item, idx) => {
    const rowBg = idx % 2 === 0 ? '#F8FAFC' : colors.white;
    drawBox(45, currentY, 505.28, rowHeight, rowBg, 3);
    doc.rect(45, currentY, 505.28, rowHeight).strokeColor('#E2E8F0').lineWidth(0.5).stroke();

    doc.font('Helvetica-Bold').fontSize(8).fillColor(colors.navyDark).text(item.label, 54, currentY + 6.5, { width: 138 });
    doc.font('Helvetica').fontSize(7.6).fillColor(colors.textDark).text(item.value || '—', 196, currentY + 6.5, { width: 344, lineBreak: false, ellipsis: true });

    currentY += rowHeight + 2.5;
  });

  currentY += 8;

  if (currentY > 560) {
    doc.addPage();
    currentY = 45;
  }

  // Section 2: Inclusions vs Exclusions
  doc.font('Helvetica-Bold').fontSize(11.5).fillColor(colors.navyDark).text('2. Inclusions & Exclusions Breakdown', 45, currentY);
  currentY += 16;

  const colWidth = 245;
  const colLeftX = 45;
  const colRightX = 305;
  const sectionTopY = currentY;
  const boxHeight = isPersonalized ? 168 : 185;

  drawBox(colLeftX, sectionTopY, colWidth, boxHeight, '#F0FDF4', 6);
  doc.rect(colLeftX, sectionTopY, colWidth, boxHeight).strokeColor('#BBF7D0').lineWidth(0.75).stroke();
  doc.font('Helvetica-Bold').fontSize(9).fillColor('#166534').text('INCLUDED DELIVERABLES', colLeftX + 12, sectionTopY + 10);

  let incY = sectionTopY + 26;
  const incList = (pkg.fullInclusions && pkg.fullInclusions.length > 0) ? pkg.fullInclusions : pkg.keyHighlights || [];
  incList.slice(0, 7).forEach((inc) => {
    doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#15803D').text('•', colLeftX + 12, incY);
    doc.font('Helvetica').fontSize(7.3).fillColor(colors.textDark).text(inc, colLeftX + 21, incY, { width: colWidth - 31 });
    incY += doc.heightOfString(inc, { width: colWidth - 31, fontSize: 7.3 }) + 3.5;
  });

  drawBox(colRightX, sectionTopY, colWidth, boxHeight, '#FEF2F2', 6);
  doc.rect(colRightX, sectionTopY, colWidth, boxHeight).strokeColor('#FECACA').lineWidth(0.75).stroke();
  doc.font('Helvetica-Bold').fontSize(9).fillColor('#991B1B').text('EXCLUDED / NOT INCLUDED', colRightX + 12, sectionTopY + 10);

  let excY = sectionTopY + 26;
  const excList = (pkg.exclusions && pkg.exclusions.length > 0) ? pkg.exclusions : [
    'Custom deliverables outside defined package scope',
    'Paid media spend where not explicitly marked included',
  ];
  excList.slice(0, 7).forEach((exc) => {
    doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#DC2626').text('•', colRightX + 12, excY);
    doc.font('Helvetica').fontSize(7.3).fillColor(colors.textDark).text(exc, colRightX + 21, excY, { width: colWidth - 31 });
    excY += doc.heightOfString(exc, { width: colWidth - 31, fontSize: 7.3 }) + 3.5;
  });

  // PAGE 2
  doc.addPage();
  currentY = 45;

  doc.font('Helvetica-Bold').fontSize(13.5).fillColor(colors.navyDark).text(
    isPersonalized
      ? `DigiBuddy4U  •  Prepared Exclusively for ${businessName}`
      : `DigiBuddy4U  •  ${pkg.name} Package Specification`,
    45,
    currentY,
    { width: 505, lineBreak: false, ellipsis: true }
  );
  doc.moveTo(45, currentY + 18).lineTo(550.28, currentY + 18).strokeColor(colors.border).stroke();
  currentY += 30;

  // Included All-In Expenses Box when present (e.g. Ultimate ₹80,000)
  if (Array.isArray(pkg.additionalCostsList) && pkg.additionalCostsList.length > 0) {
    drawBox(45, currentY, 505.28, 72, '#ECFDF5', 6);
    doc.rect(45, currentY, 505.28, 72).strokeColor('#A7F3D0').lineWidth(0.75).stroke();
    doc.font('Helvetica-Bold').fontSize(9.5).fillColor('#065F46').text(
      `Included Production & Advertising Expenses (Inside ${priceLine})`,
      58,
      currentY + 10
    );
    let cY = currentY + 27;
    pkg.additionalCostsList.forEach((cost, i) => {
      const colX = i % 2 === 0 ? 58 : 308;
      if (i % 2 === 0 && i > 0) cY += 13;
      doc.font('Helvetica').fontSize(7.8).fillColor('#064E3B').text(`✓  ${cost}`, colX, cY, { width: 230 });
    });
    currentY += 86;
  }

  // Section 3: Client Responsibilities
  doc.font('Helvetica-Bold').fontSize(11).fillColor(colors.navyDark).text('3. What We Need From You (Client Responsibilities)', 45, currentY);
  currentY += 15;

  const reqList = (pkg.clientRequirements && pkg.clientRequirements.length > 0) ? pkg.clientRequirements : [
    'Share brand assets, logo, and raw media in the shared Google Drive folder.',
    'Provide delegated partner access via Meta Business Suite (passwords are never required).',
    'Approve creatives and captions within 24 to 48 hours to maintain the posting cadence.',
  ];
  const reqBoxH = Math.max(70, reqList.length * 16 + 20);
  drawBox(45, currentY, 505.28, reqBoxH, '#EFF6FF', 6);
  doc.rect(45, currentY, 505.28, reqBoxH).strokeColor('#BFDBFE').lineWidth(0.75).stroke();

  let reqY = currentY + 11;
  reqList.slice(0, 6).forEach((req) => {
    doc.font('Helvetica-Bold').fontSize(7.5).fillColor(colors.blueElectric).text('▶', 58, reqY);
    doc.font('Helvetica').fontSize(7.8).fillColor(colors.textDark).text(req, 70, reqY, { width: 465 });
    reqY += 16;
  });

  currentY += reqBoxH + 16;

  // Section 4: Standard Workflow Rhythm
  doc.font('Helvetica-Bold').fontSize(11).fillColor(colors.navyDark).text('4. Standard Production & Delivery Workflow', 45, currentY);
  currentY += 15;

  const workflow = (pkg.monthlyWorkflow && pkg.monthlyWorkflow.length > 0) ? pkg.monthlyWorkflow : [
    { dayRange: 'Days 1 to 3', activity: 'Audit, strategy alignment, brand assets & raw media upload to shared folder.' },
    { dayRange: 'Days 3 to 7', activity: 'Content calendar preparation, scriptwriting, hook ideation, and creative copy drafting.' },
    { dayRange: 'Production Window', activity: 'Shoot planning, video production, model/influencer direction, and dynamic editing.' },
    { dayRange: 'Review & Sign-Off', activity: '100% pre-approval window before anything goes live.' },
    { dayRange: 'Publish & Scale', activity: 'Scheduled publishing, ad campaign launch & monthly reporting.' },
  ];

  workflow.forEach((wf, i) => {
    const rowBg = i % 2 === 0 ? colors.bgLight : colors.white;
    drawBox(45, currentY, 505.28, 22, rowBg, 2);
    doc.rect(45, currentY, 505.28, 22).strokeColor('#E2E8F0').lineWidth(0.5).stroke();

    doc.font('Helvetica-Bold').fontSize(7.6).fillColor(colors.navyDark).text(wf.dayRange, 55, currentY + 6, { width: 95 });
    doc.font('Helvetica').fontSize(7.6).fillColor(colors.textDark).text(wf.activity, 155, currentY + 6, { width: 385, lineBreak: false, ellipsis: true });
    currentY += 24;
  });

  currentY += 14;

  // Section 5: Terms & Operating Policies
  doc.font('Helvetica-Bold').fontSize(11).fillColor(colors.navyDark).text('5. Terms & Operating Policies', 45, currentY);
  currentY += 15;

  const terms = (pkg.generalTerms && pkg.generalTerms.length > 0) ? pkg.generalTerms : [
    'Retainer / campaign fee is paid in advance at the start of each service cycle.',
    'Revisions on creatives and captions are included before scheduling and publishing.',
    'Account management uses official delegated partner access; passwords are never required.',
  ];

  terms.forEach((term) => {
    doc.font('Helvetica').fontSize(7.7).fillColor(colors.textMuted).text(`•  ${term}`, 48, currentY, { width: 500 });
    currentY += doc.heightOfString(term, { width: 500, fontSize: 7.7 }) + 4;
  });

  // Bottom Contact CTA
  const ctaBoxY = 728;
  drawBox(45, ctaBoxY, 505.28, 50, colors.navyDark, 6);
  doc.font('Helvetica-Bold').fontSize(10).fillColor(colors.white).text(
    isPersonalized
      ? `Ready to move forward, ${businessName}?`
      : `Ready to partner on the ${pkg.name} Package?`,
    60,
    ctaBoxY + 12,
    { width: 475, lineBreak: false, ellipsis: true }
  );
  doc.font('Helvetica').fontSize(8).fillColor(colors.cyan).text(
    'WhatsApp: +91 63524 78028  |  Email: info@digibuddy4u.com  |  Web: www.digibuddy4u.com',
    60,
    ctaBoxY + 29
  );

  // Page numbers
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    doc.font('Helvetica').fontSize(7).fillColor('#94A3B8').text(
      isPersonalized
        ? `DigiBuddy4U  •  Prepared for ${businessName}  •  ${pkg.name} Package  •  Page ${i + 1} of ${range.count}`
        : `DigiBuddy4U  •  ${pkg.name} Package  •  Page ${i + 1} of ${range.count}`,
      45,
      805,
      { width: 505.28, align: 'center' }
    );
  }

  doc.end();
}

/**
 * Generates a personalized package PDF and returns it as a Node Buffer
 * so it can be uploaded directly to Meta WhatsApp Business Cloud API.
 */
export function generatePackagePDFBuffer(pkg, options = {}) {
  return new Promise((resolve, reject) => {
    const stream = new PassThrough();
    const chunks = [];

    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks)));
    stream.on('error', reject);

    try {
      generatePackagePDF(pkg, stream, options);
    } catch (err) {
      reject(err);
    }
  });
}
