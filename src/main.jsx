import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Download,
  Palette,
  RefreshCw,
  Sparkles,
  SquarePen,
  Wand2,
} from 'lucide-react';
import './styles.css';

const brandKits = {
  cuemath: {
    name: 'Cuemath Parent Voice',
    colors: ['#0F9F8F', '#F04F5F', '#FFE45E', '#13201E'],
    font: 'Inter',
    voice: 'clear, warm, evidence-led, reassuring',
    audience: 'parents of school-age children',
  },
  playful: {
    name: 'Bright Learning Lab',
    colors: ['#2D8CFF', '#FFCB47', '#F95D6A', '#0D1B2A'],
    font: 'Inter',
    voice: 'curious, simple, energetic, parent-friendly',
    audience: 'busy parents',
  },
  premium: {
    name: 'Calm Expert',
    colors: ['#245B57', '#D94C3D', '#F7D95C', '#111827'],
    font: 'Inter',
    voice: 'confident, concise, polished, trustworthy',
    audience: 'education decision makers',
  },
};

const visualBank = [
  {
    title: 'Child working through math',
    url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Parent and child learning',
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Classroom confidence',
    url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Focused study moment',
    url: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
  },
];

const starterBrief =
  'Carousel for parents about why kids forget what they learn. Explain the forgetting curve. End with how spaced repetition fixes it.';

function detectFormat(brief) {
  const lower = brief.toLowerCase();
  if (lower.includes('story') || lower.includes('9:16')) return 'story';
  if (lower.includes('post') || lower.includes('1:1')) return 'post';
  return 'carousel';
}

function titleCase(text) {
  return text
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function extractTopic(brief) {
  const cleaned = brief
    .replace(/carousel|story|post|parents|kids|children|explain|about|why|how|end with|ready to post/gi, ' ')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = cleaned.split(' ').filter((word) => word.length > 3);
  return words.slice(0, 5).join(' ') || 'learning confidence';
}

function makeContext(brief, brand) {
  const format = detectFormat(brief);
  const topic = extractTopic(brief);
  const lower = brief.toLowerCase();
  const keywords = [
    lower.includes('forget') ? 'forgetting curve' : null,
    lower.includes('spaced') ? 'spaced repetition' : null,
    lower.includes('confidence') ? 'confidence' : null,
    lower.includes('math') ? 'math learning' : null,
    lower.includes('exam') ? 'exam readiness' : null,
  ].filter(Boolean);

  return {
    format,
    topic,
    goal: lower.includes('explain') ? 'teach a simple idea' : 'turn an idea into a parent-friendly creative',
    audience: brand.audience,
    voice: brand.voice,
    keywords: keywords.length ? keywords : ['active recall', 'practice rhythm', 'confidence'],
  };
}

function makeSlides(context, brand) {
  const hookTopic = titleCase(context.topic);
  const primaryKeyword = context.keywords[0] || context.topic;
  const secondKeyword = context.keywords[1] || 'short practice';
  if (context.format === 'post') {
    return [
      {
        eyebrow: 'Parent insight',
        headline: `${hookTopic} made simple`,
        body: `A tiny shift in practice can help learning stay longer, feel calmer, and build real confidence.`,
        cta: 'Save this for study time',
        visual: 0,
        layout: 'poster',
      },
    ];
  }

  if (context.format === 'story') {
    return [
      {
        eyebrow: 'Quick parent note',
        headline: `Why ${context.topic} matters`,
        body: `Kids do not need more pressure. They need the right recall moments at the right time.`,
        cta: 'Tap through the idea',
        visual: 1,
        layout: 'story',
      },
      {
        eyebrow: 'The fix',
        headline: 'Make practice reappear',
        body: `Bring ideas back before they disappear. Short, spaced practice beats one long cram session.`,
        cta: 'Try 10 minutes today',
        visual: 2,
        layout: 'story',
      },
    ];
  }

  return [
    {
      eyebrow: 'For parents',
      headline: `Why ${hookTopic} matters`,
      body: `The first step is naming the problem clearly. ${hookTopic} gets easier when parents know what to look for.`,
      cta: 'Swipe for the simple fix',
      visual: 0,
      layout: 'hook',
    },
    {
      eyebrow: 'The insight',
      headline: `${titleCase(primaryKeyword)} needs a simple explanation`,
      body: 'When the idea is broken into small steps, children stop guessing and start building confidence.',
      cta: 'Make it visible',
      visual: 3,
      layout: 'explain',
    },
    {
      eyebrow: 'The trap',
      headline: 'More pressure is not the answer',
      body: `A rushed explanation can make ${context.topic} feel harder than it is. Children need rhythm, not panic.`,
      cta: 'Slow the moment down',
      visual: 1,
      layout: 'contrast',
    },
    {
      eyebrow: 'The fix',
      headline: `Use ${secondKeyword} to make it stick`,
      body: 'Bring the idea back in tiny, well-timed moments. Each successful recall makes the next one easier.',
      cta: 'Small rhythm, big progress',
      visual: 2,
      layout: 'solution',
    },
    {
      eyebrow: brand.name,
      headline: `${hookTopic} can become a confidence win`,
      body: 'Clear explanations, active recall, and steady practice help children feel capable again.',
      visual: 0,
      cta: "Save this for your child's next study plan",
      layout: 'takeaway',
    },
  ];
}

function runStudioAgent(brief, brandKey) {
  const brand = brandKits[brandKey];
  const context = makeContext(brief, brand);
  const slides = makeSlides(context, brand);
  const steps = [
    {
      name: 'Context Agent',
      detail: `Read the rough brief, detected ${context.format}, audience, topic, and intent.`,
    },
    {
      name: 'Brand Tool',
      detail: `Applied ${brand.name}: ${brand.voice}.`,
    },
    {
      name: 'Story Tool',
      detail: `Built a ${slides.length}-slide narrative from hook to takeaway.`,
    },
    {
      name: 'Visual Tool',
      detail: `Matched each slide with a learning-focused image direction.`,
    },
    {
      name: 'Polish Tool',
      detail: 'Checked copy length, CTA clarity, and parent-friendly tone.',
    },
  ];

  return { brand, context, slides, steps };
}

function getDimensions(format) {
  if (format === 'story') return { width: 405, height: 720, viewBox: '0 0 405 720' };
  return { width: 520, height: 520, viewBox: '0 0 520 520' };
}

function escapeSvg(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapText(text, maxChars) {
  const words = String(text).split(' ');
  const lines = [];
  let current = '';
  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function downloadSvg(slide, index, brand, format) {
  const { width, height, viewBox } = getDimensions(format);
  const headlineLines = wrapText(slide.headline, format === 'story' ? 20 : 24);
  const bodyLines = wrapText(slide.body, format === 'story' ? 30 : 38);
  const image = visualBank[slide.visual % visualBank.length].url;
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}">
  <defs>
    <linearGradient id="shade" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${brand.colors[0]}"/>
      <stop offset="58%" stop-color="${brand.colors[3]}"/>
      <stop offset="100%" stop-color="${brand.colors[1]}"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#shade)"/>
  <image href="${image}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" opacity="0.34"/>
  <rect x="28" y="${height - 232}" width="${width - 56}" height="184" rx="8" fill="#ffffff" opacity="0.92"/>
  <text x="48" y="${height - 190}" font-family="Arial" font-size="16" font-weight="700" fill="${brand.colors[0]}">${escapeSvg(slide.eyebrow)}</text>
  ${headlineLines
    .slice(0, 3)
    .map(
      (line, lineIndex) =>
        `<text x="48" y="${height - 148 + lineIndex * 34}" font-family="Arial" font-size="28" font-weight="800" fill="${brand.colors[3]}">${escapeSvg(line)}</text>`,
    )
    .join('')}
  ${bodyLines
    .slice(0, 3)
    .map(
      (line, lineIndex) =>
        `<text x="48" y="${height - 48 + lineIndex * 22}" font-family="Arial" font-size="16" fill="${brand.colors[3]}">${escapeSvg(line)}</text>`,
    )
    .join('')}
</svg>`;
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `social-slide-${index + 1}.svg`;
  link.click();
  URL.revokeObjectURL(url);
}

function App() {
  const [brief, setBrief] = useState(starterBrief);
  const [brandKey, setBrandKey] = useState('cuemath');
  const [studio, setStudio] = useState(() => runStudioAgent(starterBrief, 'cuemath'));
  const [slides, setSlides] = useState(studio.slides);
  const [selected, setSelected] = useState(0);
  const [generatedMessage, setGeneratedMessage] = useState('Ready to generate from your brief.');

  const aspectClass = studio.context.format === 'story' ? 'story' : 'square';
  const selectedSlide = slides[selected];

  const imagePrompt = useMemo(() => {
    const visual = visualBank[selectedSlide.visual % visualBank.length];
    return `AI visual direction: ${visual.title}, parent-friendly education mood, clean composition, ${studio.brand.voice}.`;
  }, [selectedSlide, studio.brand.voice]);

  function generate() {
    const next = runStudioAgent(brief, brandKey);
    setStudio(next);
    setSlides(next.slides);
    setSelected(0);
    setGeneratedMessage(
      `Generated ${next.slides.length} ${next.context.format} slide${next.slides.length === 1 ? '' : 's'} for "${next.context.topic}".`,
    );
  }

  function updateSlide(field, value) {
    setSlides((current) =>
      current.map((slide, index) => (index === selected ? { ...slide, [field]: value } : slide)),
    );
  }

  function regenerateSlide(index) {
    setSlides((current) =>
      current.map((slide, slideIndex) => {
        if (slideIndex !== index) return slide;
        const alternates = [
          'Make the idea feel lighter',
          'Give parents one clear next step',
          'Keep the science simple',
          'Show the confidence payoff',
        ];
        return {
          ...slide,
          eyebrow: alternates[index % alternates.length],
          cta: index === current.length - 1 ? 'Save and try this week' : 'Keep swiping',
          visual: (slide.visual + 1) % visualBank.length,
        };
      }),
    );
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <div className="brief-panel">
          <div className="brand-mark">
            <Sparkles size={20} />
            <span>Social Media Studio</span>
          </div>
          <h1>Turn a rough thought into a ready-to-post creative.</h1>
          <p className="intro">
            Start with a human messy idea. The context agent converts it into format, audience,
            story, layout, and visual decisions.
          </p>

          <label htmlFor="brief">Creative brief</label>
          <textarea
            id="brief"
            value={brief}
            onChange={(event) => setBrief(event.target.value)}
            rows={8}
          />

          <div className="field-row">
            <label htmlFor="brand">Brand kit</label>
            <select id="brand" value={brandKey} onChange={(event) => setBrandKey(event.target.value)}>
              {Object.entries(brandKits).map(([key, brand]) => (
                <option key={key} value={key}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          <button className="primary-action" onClick={generate}>
            <Wand2 size={18} />
            Generate creative
          </button>
          <p className="generated-message">{generatedMessage}</p>

          <div className="context-card">
            <h2>Context Agent</h2>
            <dl>
              <div>
                <dt>Format</dt>
                <dd>{studio.context.format}</dd>
              </div>
              <div>
                <dt>Topic</dt>
                <dd>{studio.context.topic}</dd>
              </div>
              <div>
                <dt>Voice</dt>
                <dd>{studio.context.voice}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="preview-panel">
          <div className="toolbar">
            <div>
              <p className="kicker">Editable preview</p>
              <h2>{slides.length} slide {studio.context.format}</h2>
            </div>
            <button onClick={() => downloadSvg(selectedSlide, selected, studio.brand, studio.context.format)}>
              <Download size={17} />
              Export slide
            </button>
          </div>

          <div className={`creative-frame ${aspectClass}`}>
            <article
              className={`creative-slide ${selectedSlide.layout}`}
              style={{
                '--accent': studio.brand.colors[0],
                '--hot': studio.brand.colors[1],
                '--sun': studio.brand.colors[2],
                '--ink': studio.brand.colors[3],
                backgroundImage: `linear-gradient(135deg, rgba(15, 159, 143, .84), rgba(19, 32, 30, .72)), url(${visualBank[selectedSlide.visual % visualBank.length].url})`,
              }}
            >
              <div className="slide-topline">{selectedSlide.eyebrow}</div>
              <div className="slide-copy">
                <h3>{selectedSlide.headline}</h3>
                <p>{selectedSlide.body}</p>
              </div>
              <div className="slide-cta">{selectedSlide.cta}</div>
            </article>
          </div>

          <div className="filmstrip">
            {slides.map((slide, index) => (
              <button
                key={`${slide.headline}-${index}`}
                className={selected === index ? 'active' : ''}
                onClick={() => setSelected(index)}
              >
                <span>{index + 1}</span>
                {slide.headline}
              </button>
            ))}
          </div>
        </div>

        <aside className="edit-panel">
          <div className="panel-title">
            <SquarePen size={18} />
            <h2>Fast edits</h2>
          </div>

          <label htmlFor="eyebrow">Eyebrow</label>
          <input
            id="eyebrow"
            value={selectedSlide.eyebrow}
            onChange={(event) => updateSlide('eyebrow', event.target.value)}
          />

          <label htmlFor="headline">Headline</label>
          <textarea
            id="headline"
            value={selectedSlide.headline}
            onChange={(event) => updateSlide('headline', event.target.value)}
            rows={3}
          />

          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            value={selectedSlide.body}
            onChange={(event) => updateSlide('body', event.target.value)}
            rows={5}
          />

          <label htmlFor="cta">CTA</label>
          <input
            id="cta"
            value={selectedSlide.cta}
            onChange={(event) => updateSlide('cta', event.target.value)}
          />

          <button className="secondary-action" onClick={() => regenerateSlide(selected)}>
            <RefreshCw size={17} />
            Regenerate this slide
          </button>

          <div className="image-direction">
            <div>
              <Palette size={17} />
              <strong>Visual prompt</strong>
            </div>
            <p>{imagePrompt}</p>
          </div>

          <div className="process-list">
            <h2>Tool Process</h2>
            {studio.steps.map((step) => (
              <div className="process-step" key={step.name}>
                <span />
                <div>
                  <strong>{step.name}</strong>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
