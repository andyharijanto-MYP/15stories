import { jsPDF } from 'jspdf';
import { Story, UserProgress } from '../types/story';

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, ' -- ')
    .replace(/\u2013/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00B7/g, ' - ')
    .replace(/\u2713/g, '[Done]')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '');
}

async function loadImageAsDataUrl(
  story: Story,
  illustrationElement?: HTMLElement | null
): Promise<{ dataUrl: string; format: 'JPEG' | 'PNG' } | null> {
  // 1. Try loading JPEG illustration path directly
  if (story.illustrationPath) {
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const canvas = document.createElement('canvas');
            const targetW = 800;
            const targetH = Math.round(
              (img.naturalHeight / Math.max(1, img.naturalWidth)) * targetW
            );
            canvas.width = targetW;
            canvas.height = targetH || 600;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              reject(new Error('No 2D context'));
              return;
            }
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.88));
          } catch (err) {
            reject(err);
          }
        };
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = story.illustrationPath!;
      });
      return { dataUrl, format: 'JPEG' };
    } catch {
      // Fallback to SVG if mounted
    }
  }

  // 2. Try serializing mounted SVG plate if present
  if (illustrationElement) {
    const svg = illustrationElement.querySelector('svg');
    if (svg) {
      try {
        const cloned = svg.cloneNode(true) as SVGSVGElement;
        cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        cloned.setAttribute('width', '800');
        cloned.setAttribute('height', '600');
        const svgStr = new XMLSerializer().serializeToString(cloned);
        const blob = new Blob([svgStr], {
          type: 'image/svg+xml;charset=utf-8',
        });
        const url = URL.createObjectURL(blob);

        try {
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
              try {
                const canvas = document.createElement('canvas');
                canvas.width = 800;
                canvas.height = 600;
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                  reject(new Error('No 2D context'));
                  return;
                }
                ctx.fillStyle = '#f8fafc';
                ctx.fillRect(0, 0, 800, 600);
                ctx.drawImage(img, 0, 0, 800, 600);
                resolve(canvas.toDataURL('image/png'));
              } catch (err) {
                reject(err);
              }
            };
            img.onerror = () => reject(new Error('SVG render failed'));
            img.src = url;
          });
          return { dataUrl, format: 'PNG' };
        } finally {
          URL.revokeObjectURL(url);
        }
      } catch {
        return null;
      }
    }
  }

  return null;
}

export async function exportStoryAsPdf(
  story: Story,
  progress: UserProgress,
  totalStories: number,
  totalVocabCount: number,
  illustrationElement?: HTMLElement | null
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  const topMargin = 20;
  const bottomLimit = pageHeight - 18;

  let y = topMargin;
  let pageNum = 1;

  const studentLabel = progress.studentName.trim() || 'Student';

  const drawPageChrome = (isFirstPage: boolean) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    if (!isFirstPage) {
      doc.text(
        sanitizePdfText(`Folio & Fable  |  Story ${story.number}: ${story.title}`),
        marginX,
        12
      );
      doc.text(
        sanitizePdfText(`Student: ${studentLabel}`),
        pageWidth - marginX,
        12,
        { align: 'right' }
      );
      doc.setDrawColor(226, 232, 240);
      doc.line(marginX, 14.5, pageWidth - marginX, 14.5);
    }
    doc.text(
      sanitizePdfText(`Page ${pageNum}`),
      pageWidth - marginX,
      pageHeight - 10,
      { align: 'right' }
    );
    doc.text(
      sanitizePdfText(
        `Student: ${studentLabel}  |  MYP Language Acquisition (${story.mypPhase} - CEFR ${story.cefrLevel})`
      ),
      marginX,
      pageHeight - 10
    );
  };

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      pageNum += 1;
      drawPageChrome(false);
      y = topMargin;
    }
  };

  const writeWrappedText = (
    text: string,
    options: {
      font?: 'helvetica' | 'times';
      style?: 'normal' | 'bold' | 'italic';
      size?: number;
      lineHeight?: number;
      color?: [number, number, number];
      x?: number;
      maxWidth?: number;
      afterSpacing?: number;
    } = {}
  ) => {
    const {
      font = 'helvetica',
      style = 'normal',
      size = 10.5,
      lineHeight = 5.2,
      color = [30, 41, 59],
      x = marginX,
      maxWidth = contentWidth,
      afterSpacing = 2.5,
    } = options;

    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(sanitizePdfText(text), maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, x, y);
      y += lineHeight;
    }
    y += afterSpacing;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    y += 3;
    doc.setDrawColor(203, 213, 225);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(title), marginX, y);
    y += 7;
  };

  // First page footer
  drawPageChrome(true);

  // Header Kicker
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(29, 78, 216);
  doc.text(
    sanitizePdfText(
      `FOLIO & FABLE  |  STORY ${story.number}  |  MYP ${story.mypPhase.toUpperCase()}  |  CEFR ${story.cefrLevel}`
    ),
    marginX,
    y
  );
  y += 7;

  // Story Title
  writeWrappedText(story.title, {
    font: 'times',
    style: 'bold',
    size: 22,
    lineHeight: 8.5,
    color: [15, 23, 42],
    afterSpacing: 2,
  });

  // Origin, Theme, Word count
  writeWrappedText(
    `${story.origin}  -  Theme: ${story.theme}  -  ${story.wordCount} words`,
    {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.5,
      color: [100, 116, 139],
      afterSpacing: 4,
    }
  );

  // Story-Specific Progress Snapshot Card
  const isRead = progress.completedStories.includes(story.id);
  const quizResult = progress.quizResults[story.id];
  const vocabDone = progress.vocabCompletedStories.includes(story.id);
  const rewrite = progress.storyRewrites?.[story.id];
  const storyWordsDiscovered = story.vocabulary.filter((v) =>
    progress.discoveredWords.includes(v.word)
  ).length;
  const storyWordsSaved = story.vocabulary.filter((v) =>
    progress.savedWords.includes(v.word)
  ).length;

  ensureSpace(31);
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(marginX, y, contentWidth, 27, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('STORY PROGRESS SNAPSHOT', marginX + 4, y + 6);
  doc.text(
    sanitizePdfText(`Student: ${studentLabel}`),
    marginX + contentWidth - 4,
    y + 6,
    { align: 'right' }
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const quizLabel = quizResult
    ? `${quizResult.score}/${quizResult.total} (${Math.round(
        (quizResult.score / quizResult.total) * 100
      )}%)`
    : 'Not attempted yet';
  const rewriteLabel = rewrite?.submitted
    ? `Submitted (${rewrite.wordCount} words)`
    : rewrite && rewrite.wordCount > 0
      ? `Draft (${rewrite.wordCount} words)`
      : 'Pending';

  doc.text(
    sanitizePdfText(`Reading Status: ${isRead ? 'Completed' : 'In Progress'}`),
    marginX + 4,
    y + 12
  );
  doc.text(
    sanitizePdfText(`Comprehension Quiz: ${quizLabel}`),
    marginX + 90,
    y + 12
  );
  doc.text(
    sanitizePdfText(
      `Vocab Task: ${vocabDone ? 'Completed' : 'Pending'} (${storyWordsDiscovered}/${story.vocabulary.length} discovered, ${storyWordsSaved} saved)`
    ),
    marginX + 4,
    y + 17.5
  );
  doc.text(
    sanitizePdfText(`Audio Pace: ${progress.preferredWpm} WPM`),
    marginX + 120,
    y + 17.5
  );
  doc.text(
    sanitizePdfText(`Story Rewrite (150-200 words): ${rewriteLabel}`),
    marginX + 4,
    y + 23
  );

  y += 32;

  // Embedded Illustration (if available)
  const imageAsset = await loadImageAsDataUrl(story, illustrationElement);
  if (imageAsset) {
    const imgW = 104;
    const imgH = 78;
    ensureSpace(imgH + 10);
    const imgX = (pageWidth - imgW) / 2;
    doc.setDrawColor(203, 213, 225);
    doc.rect(imgX - 0.5, y - 0.5, imgW + 1, imgH + 1);
    doc.addImage(imageAsset.dataUrl, imageAsset.format, imgX, y, imgW, imgH);
    y += imgH + 4;

    doc.setFont('times', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    const captionLines = doc.splitTextToSize(
      sanitizePdfText(story.illustrationCaption),
      contentWidth - 20
    ) as string[];
    for (const cLine of captionLines) {
      ensureSpace(4.5);
      doc.text(cLine, pageWidth / 2, y, { align: 'center' });
      y += 4.2;
    }
    y += 4;
  }

  // 1. Story Text
  drawSectionHeading('01. Story Reading');
  writeWrappedText(story.summary, {
    font: 'helvetica',
    style: 'italic',
    size: 10,
    lineHeight: 4.8,
    color: [71, 85, 105],
    afterSpacing: 4,
  });

  for (const para of story.paragraphs) {
    writeWrappedText(para, {
      font: 'times',
      style: 'normal',
      size: 11.5,
      lineHeight: 5.8,
      color: [15, 23, 42],
      afterSpacing: 3.5,
    });
  }

  // Story Takeaway
  ensureSpace(16);
  const takeawayLines = doc.splitTextToSize(
    sanitizePdfText(`Story Takeaway: ${story.moralOrTakeaway}`),
    contentWidth - 8
  ) as string[];
  const boxH = takeawayLines.length * 5 + 6;
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(marginX, y, contentWidth, boxH, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  let ty = y + 5.5;
  for (const tLine of takeawayLines) {
    doc.text(tLine, marginX + 4, ty);
    ty += 5;
  }
  y += boxH + 6;

  // 2. Comprehension Check
  drawSectionHeading('02. Comprehension Check');
  writeWrappedText(
    quizResult
      ? `Recorded Score: ${quizResult.score} out of ${quizResult.total} (${Math.round(
          (quizResult.score / quizResult.total) * 100
        )}%)`
      : 'Status: Not yet submitted in app. Answer keys and explanations are included below for self-study.',
    {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.5,
      color: [71, 85, 105],
      afterSpacing: 4,
    }
  );

  story.questions.forEach((q, idx) => {
    const userChoice = quizResult?.answers?.[q.id];
    ensureSpace(26);

    const typeTitle =
      q.type === 'true-false'
        ? 'True / False'
        : q.type === 'inference'
          ? 'Reading Inference'
          : 'Multiple Choice';

    writeWrappedText(`Q${idx + 1} (${typeTitle}): ${q.prompt}`, {
      font: 'helvetica',
      style: 'bold',
      size: 10,
      lineHeight: 4.8,
      color: [15, 23, 42],
      afterSpacing: 1.5,
    });

    q.options.forEach((opt, optIdx) => {
      const letter = String.fromCharCode(65 + optIdx);
      const markers: string[] = [];
      if (optIdx === q.correctIndex) markers.push('Correct Answer');
      if (userChoice === optIdx) markers.push('Your Choice');
      const suffix = markers.length > 0 ? `  [${markers.join(' / ')}]` : '';

      writeWrappedText(`${letter}. ${opt}${suffix}`, {
        font: 'helvetica',
        style: optIdx === q.correctIndex ? 'bold' : 'normal',
        size: 9.5,
        lineHeight: 4.5,
        color:
          optIdx === q.correctIndex
            ? [4, 120, 87]
            : userChoice === optIdx
              ? [190, 18, 60]
              : [51, 65, 85],
        x: marginX + 4,
        maxWidth: contentWidth - 4,
        afterSpacing: 0.8,
      });
    });

    writeWrappedText(`Explanation: ${q.explanation}`, {
      font: 'helvetica',
      style: 'italic',
      size: 9,
      lineHeight: 4.3,
      color: [71, 85, 105],
      x: marginX + 4,
      maxWidth: contentWidth - 4,
      afterSpacing: 4,
    });
  });

  // 3. New Vocabulary Discovery
  drawSectionHeading('03. New Vocabulary Discovery');
  writeWrappedText(
    `Target Words (${story.vocabulary.length} key words) - Discovered: ${storyWordsDiscovered}/${story.vocabulary.length} - Saved to Word Bank: ${storyWordsSaved}`,
    {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.5,
      color: [71, 85, 105],
      afterSpacing: 4,
    }
  );

  story.vocabulary.forEach((v, idx) => {
    const isDiscovered = progress.discoveredWords.includes(v.word);
    const isSaved = progress.savedWords.includes(v.word);
    const statusParts: string[] = [];
    if (isDiscovered) statusParts.push('Discovered');
    if (isSaved) statusParts.push('Saved');
    const statusStr =
      statusParts.length > 0 ? `  [${statusParts.join(', ')}]` : '';

    ensureSpace(24);
    writeWrappedText(
      `${idx + 1}. ${v.word} (${v.partOfSpeech}, CEFR ${v.cefr})${statusStr}`,
      {
        font: 'helvetica',
        style: 'bold',
        size: 10.5,
        lineHeight: 5,
        color: [15, 23, 42],
        afterSpacing: 1,
      }
    );

    writeWrappedText(`Definition: ${v.definition}`, {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.5,
      color: [30, 41, 59],
      x: marginX + 4,
      maxWidth: contentWidth - 4,
      afterSpacing: 1,
    });

    writeWrappedText(`Story Sentence: "${v.storySentence}"`, {
      font: 'times',
      style: 'italic',
      size: 9.8,
      lineHeight: 4.6,
      color: [71, 85, 105],
      x: marginX + 4,
      maxWidth: contentWidth - 4,
      afterSpacing: 1,
    });

    writeWrappedText(
      `Practice Sentence: ${v.clozeSentence}  (Answer: ${v.clozeAnswer})`,
      {
        font: 'helvetica',
        style: 'normal',
        size: 9.2,
        lineHeight: 4.4,
        color: [51, 65, 85],
        x: marginX + 4,
        maxWidth: contentWidth - 4,
        afterSpacing: 3.5,
      }
    );
  });

  // 4. Story Rewrite Task (150-200 Words)
  drawSectionHeading('04. Story Rewrite in Your Own Words (150-200 Words)');
  if (rewrite && rewrite.text.trim().length > 0) {
    writeWrappedText(
      `Status: ${rewrite.submitted ? 'Submitted' : 'Draft'}  |  Word Count: ${rewrite.wordCount} words (Target: 150-200 words)`,
      {
        font: 'helvetica',
        style: 'normal',
        size: 9.5,
        lineHeight: 4.5,
        color: [71, 85, 105],
        afterSpacing: 3,
      }
    );
    writeWrappedText(rewrite.text, {
      font: 'times',
      style: 'normal',
      size: 11,
      lineHeight: 5.6,
      color: [15, 23, 42],
      afterSpacing: 5,
    });
  } else {
    writeWrappedText(
      `Task Prompt: Retell "${story.title}" using your own English sentences in 150-200 words. Status: Not completed yet.`,
      {
        font: 'helvetica',
        style: 'italic',
        size: 9.5,
        lineHeight: 4.6,
        color: [100, 116, 139],
        afterSpacing: 5,
      }
    );
  }

  // 5. Overall Learner Portfolio Progress
  drawSectionHeading('05. Overall Learning Portfolio Progress');
  const allQuizzes = Object.values(progress.quizResults);
  const rewritesSubmittedCount = Object.values(
    progress.storyRewrites || {}
  ).filter((r) => r.submitted).length;
  const overallAvg =
    allQuizzes.length > 0
      ? `${Math.round(
          (allQuizzes.reduce((s, r) => s + r.score / r.total, 0) /
            allQuizzes.length) *
            100
        )}%`
      : 'N/A';

  const exportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  writeWrappedText(
    `Stories Completed: ${progress.completedStories.length} / ${totalStories}   |   Comprehension Quizzes Completed: ${allQuizzes.length} / ${totalStories} (Avg: ${overallAvg})`,
    {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.8,
      color: [30, 41, 59],
      afterSpacing: 1.5,
    }
  );
  writeWrappedText(
    `Vocab Tasks Completed: ${progress.vocabCompletedStories.length} / ${totalStories}   |   Story Rewrites Submitted: ${rewritesSubmittedCount} / ${totalStories}`,
    {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.8,
      color: [30, 41, 59],
      afterSpacing: 1.5,
    }
  );
  writeWrappedText(
    `Total Words Discovered: ${progress.discoveredWords.length} / ${totalVocabCount}   |   Saved Words: ${progress.savedWords.length}`,
    {
      font: 'helvetica',
      style: 'normal',
      size: 9.5,
      lineHeight: 4.8,
      color: [30, 41, 59],
      afterSpacing: 1.5,
    }
  );
  writeWrappedText(
    `Student: ${studentLabel}  |  Exported on ${exportDate} from Folio & Fable`,
    {
      font: 'helvetica',
      style: 'italic',
      size: 8.5,
      lineHeight: 4.2,
      color: [100, 116, 139],
      afterSpacing: 0,
    }
  );

  const safeNameSlug = studentLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const filename = safeNameSlug
    ? `folio-fable-story-${story.number}-${story.slug}-${safeNameSlug}.pdf`
    : `folio-fable-story-${story.number}-${story.slug}.pdf`;

  doc.save(filename);
}
