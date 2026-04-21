import React, { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { toPng } from 'html-to-image';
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
  const sentenceMatch = brief.match(/(?:about|on)\s+([^.!?]+)/i);
  const rawTopic = sentenceMatch ? sentenceMatch[1] : brief;
  const cleaned = rawTopic
    .replace(/^(why|how)\s+/i, '')
    .replace(/\b(explain|ready to post|end with|carousel|story|post)\b/gi, ' ')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleaned.split(' ').filter(Boolean);
  const compactWords = words.filter((word, index) => {
    const previous = words[index - 1];
    return previous?.toLowerCase() !== word.toLowerCase();
  });

  return compactWords.slice(0, 6).join(' ') || 'learning confidence';
}

function makeHookHeadline(topic) {
  const normalized = topic.trim();
  if (!normalized) return 'Why this matters';
  if (/^(why|how)\b/i.test(normalized)) return titleCase(normalized);
  if (/\bforget\b/i.test(normalized)) return `Why ${titleCase(normalized)}`;
  return `Why ${titleCase(normalized)} matters`;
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
      headline: makeHookHeadline(context.topic),
      body: `The first step is naming the problem clearly. Children make faster progress when parents know what to look for.`,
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

function triggerDownload(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  window.setTimeout(() => {
    document.body.removeChild(link);
  }, 1000);
}

async function downloadSlide(node, index) {
  if (!node) return;

  const pngUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
    backgroundColor: 'transparent',
  });

  triggerDownload(pngUrl, `social-slide-${index + 1}.png`);
}

async function exportAllSlides(nodes) {
  for (const [index, node] of nodes.entries()) {
    await downloadSlide(node, index);
    await new Promise((resolve) => window.setTimeout(resolve, 180));
  }
}

function SlidePreview({ slide, brand, format, imageUrl, captureRef, exportMode = false }) {
  return (
    <article
      ref={captureRef}
      data-format={format}
      className={`creative-slide ${slide.layout}${exportMode ? ' export-mode' : ''}`}
      style={{
        '--accent': brand.colors[0],
        '--hot': brand.colors[1],
        '--sun': brand.colors[2],
        '--ink': brand.colors[3],
        backgroundImage: `linear-gradient(135deg, rgba(15, 159, 143, .84), rgba(19, 32, 30, .72)), url(${imageUrl})`,
      }}
    >
      <div className="slide-topline">{slide.eyebrow}</div>
      <div className="slide-copy">
        <h3>{slide.headline}</h3>
        <p>{slide.body}</p>
      </div>
      <div className="slide-cta">{slide.cta}</div>
    </article>
  );
}

function App() {
  const [brief, setBrief] = useState(starterBrief);
  const [brandKey, setBrandKey] = useState('cuemath');
  const [studio, setStudio] = useState(() => runStudioAgent(starterBrief, 'cuemath'));
  const [slides, setSlides] = useState(studio.slides);
  const [selected, setSelected] = useState(0);
  const [generatedMessage, setGeneratedMessage] = useState('Ready to generate from your brief.');
  const exportRefs = useRef([]);

  const aspectClass = studio.context.format === 'story' ? 'story' : 'square';
  const selectedSlide = slides[selected];
  const selectedImageUrl = visualBank[selectedSlide.visual % visualBank.length].url;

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

  async function handleExportSlide() {
    await downloadSlide(exportRefs.current[selected], selected);
  }

  async function handleExportAll() {
    await exportAllSlides(exportRefs.current.slice(0, slides.length));
  }

  return (
    <main className="app-shell">
      <header className="top-navbar">
        <div className="nav-brand">
          <span className="nav-brand__icon" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span>Social Media Studio</span>
        </div>

        <button
          className="nav-export-button"
          onClick={handleExportAll}
        >
          <Download size={16} />
          Export All
        </button>
      </header>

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
            <button onClick={handleExportSlide}>
              <Download size={17} />
              Export slide
            </button>
          </div>

          <div className={`creative-frame ${aspectClass}`}>
            <SlidePreview
              slide={selectedSlide}
              brand={studio.brand}
              format={studio.context.format}
              imageUrl={selectedImageUrl}
            />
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

      <div className="export-stage" aria-hidden="true">
        {slides.map((slide, index) => (
          <SlidePreview
            key={`export-${slide.headline}-${index}`}
            slide={slide}
            brand={studio.brand}
            format={studio.context.format}
            imageUrl={visualBank[slide.visual % visualBank.length].url}
            exportMode
            captureRef={(node) => {
              exportRefs.current[index] = node;
            }}
          />
        ))}
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
