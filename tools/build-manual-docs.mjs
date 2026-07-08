import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manualDir = path.join(root, 'manual');
const out = {
  md: path.join(manualDir, 'ezledview-user-manual.md'),
  html: path.join(manualDir, 'ezledview-user-manual.html'),
  docx: path.join(manualDir, 'ezledview-user-manual.docx'),
  pdf: path.join(manualDir, 'ezledview-user-manual.pdf')
};

const manual = {
  title: 'ezledview PRO 사용자 매뉴얼',
  subtitle: '조달 VAT 포함 견적, 자동 추천, 출력/PDF, XLSX 실무 가이드',
  version: 'v54 GitHub Pages Edition',
  date: '2026-07-08',
  sections: [
    {
      heading: '1. 개요',
      paragraphs: [
        'ezledview PRO는 LED 전광판 영업 상담에서 모델 선정, 조달품목 비교, VAT 포함 견적, 출력/PDF, XLSX 견적서 생성을 한 화면에서 처리하도록 만든 정적 웹 앱입니다.',
        '이번 버전은 GitHub Pages에 바로 올릴 수 있는 단일 HTML 구조이며, 별도 서버나 데이터베이스 없이 브라우저에서 실행됩니다.'
      ],
      bullets: [
        '조달품목만 대상으로 등급 비교를 수행합니다.',
        '모든 견적 금액은 VAT 포함 기준으로 표시합니다.',
        '출력/PDF는 상담에 필요한 핵심 견적 정보만 정리해 인쇄합니다.',
        '엑셀 파일은 실제 XLSX 형식으로 생성해 문서 열기 오류를 줄였습니다.'
      ]
    },
    {
      heading: '2. 빠른 시작',
      paragraphs: [
        '브라우저에서 index.html을 열고, 좌측 입력 패널에서 고객명, 사업명, 설치 환경, 목표 화면 크기, 예산 성향을 입력합니다.',
        '입력 후 자동 추천 또는 등급 비교 패널을 열어 제안 모델을 선택하고, 결과 영역에서 총액과 구성 항목을 확인합니다.'
      ],
      bullets: [
        '실내용/옥외용을 먼저 확정합니다.',
        '가로와 세로 목표 크기를 입력합니다.',
        '시청거리와 예산 성향을 입력하면 추천 점수가 현실적으로 조정됩니다.',
        '추천안 적용 후 출력 또는 XLSX 버튼으로 문서를 생성합니다.'
      ]
    },
    {
      heading: '3. 조달품목 등급 비교',
      paragraphs: [
        '등급 비교는 물품식별번호와 단가가 있는 조달 가능 품목만 사용합니다. 비조달 품목이나 단가 미확정 품목은 비교 대상에서 제외됩니다.',
        '비교 결과는 경제안, 균형안, 고성능안 관점으로 정리되어 고객의 예산과 목적에 맞는 제안 흐름을 빠르게 만들 수 있습니다.'
      ],
      bullets: [
        '경제안: VAT 포함 총액과 예산 적합성을 우선합니다.',
        '균형안: 화면 적합도, 금액, 전력, 중량, 컨트롤러 여유를 종합합니다.',
        '고성능안: 해상도, 밝기, 주사율, 시인성을 우선합니다.'
      ]
    },
    {
      heading: '4. 자동 추천 기준',
      paragraphs: [
        '자동 추천은 단순히 가장 저렴한 모델을 고르는 방식이 아니라 실제 상담 조건을 점수화합니다. 설치 환경, 화면 크기, 캐비닛 배열, 픽셀 피치, 밝기, 주사율, 전력, 중량, 컨트롤러 포트, 예산 성향을 함께 평가합니다.',
        '추천 결과를 그대로 확정하기보다 고객의 설치 현장 조건과 예산 결재선을 확인한 뒤 최종 제안안으로 다듬는 것이 좋습니다.'
      ],
      bullets: [
        '옥외 현장은 밝기, 방수, 구조물, 전기 공사 리스크를 우선 확인합니다.',
        '실내 현장은 시청거리, 픽셀 피치, 콘텐츠 해상도, 유지보수 접근성을 우선 확인합니다.',
        '목표 크기와 실제 캐비닛 배열 차이가 클수록 설치 공간 재확인이 필요합니다.',
        '컨트롤러 포트 여유가 부족하면 현장 확장성 설명을 보강하세요.'
      ]
    },
    {
      heading: '5. VAT 포함 가격 원칙',
      paragraphs: [
        '조달 상담에서는 고객이 실제 결재해야 하는 금액이 중요하므로 모든 금액을 VAT 포함 기준으로 표시합니다. 화면 총액, 세부 항목, 출력물, XLSX 견적서 모두 같은 원칙을 따릅니다.',
        '내부 공급가와 세액은 참고 항목으로만 제공되며, 고객 표시 총액에 별도 부가세를 추가하지 않습니다.'
      ],
      bullets: [
        '고객에게는 “총 제안금액 / VAT 포함”으로 설명합니다.',
        '별도 부가세 없음 문구를 견적서와 출력물에 유지합니다.',
        '기존 별도 부가세 계산 방식과 혼동되지 않도록 상담 초기에 기준을 명확히 합니다.'
      ]
    },
    {
      heading: '6. 출력/PDF 사용법',
      paragraphs: [
        '출력 버튼은 화면 전체를 복잡하게 인쇄하지 않고 고객명, 사업명, 추천 모델, 핵심 사양, 화면 크기, 견적 항목, 총액, 주의사항, 상담 메모 중심으로 정리합니다.',
        '브라우저 인쇄 창에서 대상 프린터를 PDF 저장으로 선택하면 상담용 PDF 파일을 만들 수 있습니다.'
      ],
      bullets: [
        '출력 전 고객명과 사업명을 입력합니다.',
        '추천안을 적용한 뒤 출력하면 모델과 금액 정합성이 맞습니다.',
        'PDF 저장 시 용지는 A4, 배율은 기본값 또는 페이지 맞춤을 권장합니다.',
        '불필요한 입력 패널과 버튼은 출력물에서 제외됩니다.'
      ]
    },
    {
      heading: '7. XLSX 견적서',
      paragraphs: [
        '엑셀 출력은 실제 XLSX 구조로 생성됩니다. 따라서 확장자만 xlsx인 HTML 파일이 아니라, Excel에서 정상적으로 열 수 있는 문서 패키지입니다.',
        '견적서에는 고객/기관, 사업명, VAT 포함 금액 기준, 추천 모델, 조달 정보, 세부 견적 항목, 총 제안금액이 포함됩니다.'
      ],
      bullets: [
        '파일명은 고객명을 기준으로 자동 생성됩니다.',
        '금액 열은 숫자 값으로 들어가 후속 편집이 쉽습니다.',
        '총액과 세부 항목은 화면 견적 기준과 동일하게 생성됩니다.'
      ]
    },
    {
      heading: '8. 영업 상담 팁',
      paragraphs: [
        '수주 확률을 높이려면 모델 사양보다 고객의 의사결정 리스크를 먼저 줄여야 합니다. 예산, 조달 가능 여부, 설치 가능성, 유지보수, 콘텐츠 운영 부담을 짧고 명확하게 정리해 주세요.',
        '추천안은 하나만 제시하기보다 경제안, 균형안, 고성능안 중 2개 안을 비교해 고객이 스스로 선택한다고 느끼게 하는 것이 효과적입니다.'
      ],
      bullets: [
        '첫 상담에서는 VAT 포함 총액과 조달 가능 여부를 먼저 말합니다.',
        '화면 크기 차이는 “실제 설치 가능한 캐비닛 배열” 기준으로 설명합니다.',
        '옥외 현장은 구조물, 전기, 민원 가능성을 사전에 질문합니다.',
        '실내 현장은 시청거리와 콘텐츠 해상도 기준으로 피치를 설명합니다.',
        '견적서 전송 후에는 “예산 결재용 요약안이 필요하신가요?”라고 후속 자료를 제안합니다.'
      ]
    },
    {
      heading: '9. GitHub Pages 운영',
      paragraphs: [
        '이 앱은 정적 파일만으로 구성되어 GitHub Pages, Netlify, Vercel, 사내 웹서버 어디에서나 호스팅할 수 있습니다. GitHub Pages에서는 index.html이 저장소 루트에 있으면 자동으로 첫 화면이 됩니다.',
        '조달 DB와 추천 로직을 수정한 뒤에는 브라우저에서 추천, 출력, XLSX 다운로드를 반드시 한 번씩 확인하세요.'
      ],
      bullets: [
        '저장소 루트에 index.html을 둡니다.',
        '.nojekyll 파일을 유지해 정적 파일을 그대로 배포합니다.',
        '업데이트 후 Pages 배포 완료까지 몇 분 정도 걸릴 수 있습니다.',
        '공개 URL에서 새로고침 후 버전과 기능을 확인합니다.'
      ]
    },
    {
      heading: '10. 문제 해결',
      paragraphs: [
        '브라우저나 엑셀 보안 설정에 따라 다운로드 파일 확인 안내가 표시될 수 있습니다. 파일은 로컬 브라우저에서 생성되며 서버로 업로드되지 않습니다.',
        '추천 결과가 기대와 다르면 설치 환경, 목표 크기, 예산 성향, 시청거리 입력값을 먼저 확인하세요.'
      ],
      bullets: [
        '출력물이 비어 있으면 추천안을 먼저 적용한 뒤 다시 출력합니다.',
        'XLSX가 열리지 않으면 최신 버전 파일인지 확인하고 다시 다운로드합니다.',
        'GitHub Pages에서 404가 나오면 index.html이 저장소 루트에 있는지 확인합니다.',
        '금액이 다르게 보이면 VAT 포함 기준이 적용된 최신 파일인지 확인합니다.'
      ]
    }
  ]
};

fs.mkdirSync(manualDir, { recursive: true });

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeHtml(value) {
  return escapeXml(value).replace(/'/g, '&#39;');
}

function markdown() {
  const lines = [`# ${manual.title}`, '', `**${manual.subtitle}**`, '', `- 버전: ${manual.version}`, `- 기준일: ${manual.date}`, ''];
  for (const section of manual.sections) {
    lines.push(`## ${section.heading}`, '');
    section.paragraphs.forEach((p) => lines.push(p, ''));
    if (section.bullets?.length) {
      section.bullets.forEach((b) => lines.push(`- ${b}`));
      lines.push('');
    }
  }
  return lines.join('\n').trimEnd() + '\n';
}

function html() {
  const sections = manual.sections.map((section) => `
    <section>
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n      ')}
      ${section.bullets?.length ? `<ul>${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
    </section>`).join('\n');
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(manual.title)}</title>
<style>
@page{size:A4;margin:16mm 14mm}
*{box-sizing:border-box}
body{margin:0;background:#f8fafc;color:#0f172a;font-family:"Malgun Gothic","맑은 고딕",Arial,sans-serif;line-height:1.62}
main{max-width:860px;margin:0 auto;background:white;padding:42px 48px}
h1{margin:0 0 8px;font-size:30px;letter-spacing:0;color:#0f172a}
.subtitle{margin:0 0 18px;color:#334155;font-size:15px}
.meta{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 26px}
.meta span{border:1px solid #cbd5e1;border-radius:999px;padding:5px 10px;color:#475569;background:#f8fafc;font-size:12px}
h2{break-after:avoid;margin:28px 0 10px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:18px;color:#1d4ed8}
p{margin:0 0 9px;font-size:13.5px}
ul{margin:8px 0 0 0;padding:0;list-style:none}
li{position:relative;margin:0 0 7px;padding-left:18px;font-size:13.2px}
li:before{content:"";position:absolute;left:3px;top:.72em;width:6px;height:6px;border-radius:50%;background:#2563eb}
.notice{margin:24px 0 0;padding:12px 14px;border:1px solid #bfdbfe;border-radius:8px;background:#eff6ff;color:#1e3a8a;font-size:12.5px}
@media print{body{background:white}main{padding:0;max-width:none}.notice{break-inside:avoid}}
</style>
</head>
<body>
<main>
  <h1>${escapeHtml(manual.title)}</h1>
  <p class="subtitle">${escapeHtml(manual.subtitle)}</p>
  <div class="meta"><span>${escapeHtml(manual.version)}</span><span>기준일 ${escapeHtml(manual.date)}</span><span>GitHub Pages 정적 호스팅</span></div>
  ${sections}
  <p class="notice">본 매뉴얼의 금액 설명은 조달/상담 단가 VAT 포함 기준입니다. 고객 표시 총액에 별도 부가세를 추가하지 않습니다.</p>
</main>
</body>
</html>
`;
}

function crc32(buffer) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[i] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const byte of buffer) crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date = new Date()) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const dosDate = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, date: dosDate };
}

function zip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const dt = dosDateTime();
  for (const entry of entries) {
    const name = Buffer.from(entry.name, 'utf8');
    const data = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(dt.time, 10);
    local.writeUInt16LE(dt.date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, name, data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(dt.time, 12);
    central.writeUInt16LE(dt.date, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, name);
    offset += local.length + name.length + data.length;
  }
  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, ...centralParts, end]);
}

function wp(text, style = '') {
  const pPr = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : '';
  return `<w:p>${pPr}<w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function bullet(text) {
  return `<w:p><w:pPr><w:pStyle w:val="ListParagraph"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr></w:pPr><w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function docxDocument() {
  const body = [wp(manual.title, 'Title'), wp(manual.subtitle, 'Subtitle'), wp(`${manual.version} · 기준일 ${manual.date}`, 'Meta')];
  for (const section of manual.sections) {
    body.push(wp(section.heading, 'Heading1'));
    section.paragraphs.forEach((p) => body.push(wp(p)));
    section.bullets.forEach((b) => body.push(bullet(b)));
  }
  body.push(wp('본 매뉴얼의 금액 설명은 조달/상담 단가 VAT 포함 기준입니다. 고객 표시 총액에 별도 부가세를 추가하지 않습니다.', 'Notice'));
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:body>
${body.join('\n')}
<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>
</w:body>
</w:document>`;
}

function stylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="Malgun Gothic"/><w:sz w:val="21"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="Malgun Gothic"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:qFormat/><w:pPr><w:spacing w:after="160"/></w:pPr><w:rPr><w:b/><w:color w:val="0F172A"/><w:sz w:val="36"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:qFormat/><w:rPr><w:color w:val="334155"/><w:sz w:val="22"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Meta"><w:name w:val="Meta"/><w:rPr><w:color w:val="64748B"/><w:sz w:val="18"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="260" w:after="120"/></w:pPr><w:rPr><w:b/><w:color w:val="1D4ED8"/><w:sz w:val="25"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:pPr><w:ind w:left="420" w:hanging="240"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Notice"><w:name w:val="Notice"/><w:pPr><w:spacing w:before="220"/></w:pPr><w:rPr><w:b/><w:color w:val="1E3A8A"/><w:sz w:val="20"/></w:rPr></w:style>
</w:styles>`;
}

function numberingXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="420" w:hanging="240"/></w:pPr><w:rPr><w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="Malgun Gothic"/></w:rPr></w:lvl></w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
</w:numbering>`;
}

function writeDocx() {
  const entries = [
    { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>` },
    { name: '_rels/.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>` },
    { name: 'word/_rels/document.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>` },
    { name: 'word/document.xml', data: docxDocument() },
    { name: 'word/styles.xml', data: stylesXml() },
    { name: 'word/numbering.xml', data: numberingXml() },
    { name: 'docProps/core.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${escapeXml(manual.title)}</dc:title><dc:creator>ezledview PRO</dc:creator><cp:lastModifiedBy>ezledview PRO</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">2026-07-08T00:00:00Z</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">2026-07-08T00:00:00Z</dcterms:modified></cp:coreProperties>` },
    { name: 'docProps/app.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>ezledview PRO Manual Builder</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop><Company>ezledview PRO</Company><LinksUpToDate>false</LinksUpToDate><SharedDoc>false</SharedDoc><HyperlinksChanged>false</HyperlinksChanged><AppVersion>1.0</AppVersion></Properties>` }
  ];
  fs.writeFileSync(out.docx, zip(entries));
}

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  return candidates.find((candidate) => fs.existsSync(candidate));
}

function writePdf() {
  const browser = findBrowser();
  if (!browser) {
    console.warn('PDF skipped: Chrome or Edge was not found.');
    return false;
  }
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ezv-manual-'));
  const result = spawnSync(browser, [
    '--headless',
    '--disable-gpu',
    '--disable-crash-reporter',
    '--disable-crashpad',
    '--no-first-run',
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${out.pdf}`,
    pathToFileURL(out.html).href
  ], { encoding: 'utf8' });
  fs.rmSync(profile, { recursive: true, force: true });
  if (result.status !== 0 || !fs.existsSync(out.pdf)) {
    console.warn(result.stderr || result.stdout || 'PDF generation failed.');
    return false;
  }
  return true;
}

fs.writeFileSync(out.md, markdown(), 'utf8');
fs.writeFileSync(out.html, html(), 'utf8');
writeDocx();
const pdfOk = writePdf();

console.log(JSON.stringify({
  markdown: out.md,
  html: out.html,
  docx: out.docx,
  pdf: pdfOk ? out.pdf : null
}, null, 2));
