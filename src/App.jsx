
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity, ArrowDown, ArrowRight, Atom, BarChart3, BookOpen,
  Brain, CheckCircle2, ChevronRight, Cpu, Gauge, Layers3, Menu,
  Play, RotateCcw, Sparkles, Target, TrendingUp, X, Zap
} from "lucide-react";
import "./App.css";

const sections = [
  ["Introduction", "introduction"],
  ["Multiobjective", "multiobjective"],
  ["Pareto Lab", "pareto"],
  ["Multimodal Search", "multimodal"],
  ["Algorithm Lab", "algorithm"],
  ["Applications", "applications"],
  ["Mock Exam", "quiz"],
];

const initialPoints = [
  { id: "A", x: 12, y: 76 },
  { id: "B", x: 22, y: 62 },
  { id: "C", x: 34, y: 48 },
  { id: "D", x: 46, y: 38 },
  { id: "E", x: 58, y: 29 },
  { id: "F", x: 72, y: 20 },
  { id: "G", x: 31, y: 82 },
  { id: "H", x: 55, y: 70 },
  { id: "I", x: 79, y: 58 },
  { id: "J", x: 85, y: 86 },
];

const examQuestions = [
  {
    topic: "Multiobjective optimisation",
    question: "What is the main purpose of multiobjective optimisation?",
    options: [
      "To optimise several potentially conflicting objectives simultaneously",
      "To find only one local optimum",
      "To eliminate all problem constraints",
      "To maximise the number of generations",
    ],
    answer: 0,
    explanation: "Multiobjective optimisation considers several objectives at once. Since objectives may conflict, the result is often a set of trade-off solutions rather than one universally best answer.",
  },
  {
    topic: "Multiobjective optimisation",
    question: "Which mathematical expression represents a minimisation problem with m objectives?",
    options: [
      "Maximise f(x) = 0",
      "Minimise F(x) = [f₁(x), f₂(x), ..., fₘ(x)]",
      "Minimise only the population size",
      "Maximise every constraint",
    ],
    answer: 1,
    explanation: "A multiobjective problem can be represented by an objective vector containing m objective functions, subject to constraints.",
  },
  {
    topic: "Pareto dominance",
    question: "In a minimisation problem, solution A dominates solution B when:",
    options: [
      "A is worse in every objective",
      "A is no worse in every objective and strictly better in at least one",
      "A and B have the same objective values",
      "A has a larger decision vector",
    ],
    answer: 1,
    explanation: "Pareto dominance requires weak improvement in all objectives and strict improvement in at least one objective.",
  },
  {
    topic: "Pareto dominance",
    question: "A = (3, 7) and B = (5, 9). Both objectives are minimised. Which statement is correct?",
    options: [
      "B dominates A",
      "A dominates B",
      "Neither dominates the other",
      "They are identical solutions",
    ],
    answer: 1,
    explanation: "A is better in both objectives: 3 is less than 5, and 7 is less than 9. Therefore A dominates B.",
  },
  {
    topic: "Pareto dominance",
    question: "A = (4, 8) and B = (6, 5). Both objectives are minimised. What is their relationship?",
    options: [
      "A dominates B",
      "B dominates A",
      "Neither dominates the other",
      "Both are infeasible",
    ],
    answer: 2,
    explanation: "A is better in objective 1, while B is better in objective 2. Neither dominates the other.",
  },
  {
    topic: "Pareto front",
    question: "What does the Pareto front represent?",
    options: [
      "The set of all random solutions",
      "The set of non-dominated objective vectors",
      "The set of worst-performing solutions",
      "The algorithm's mutation operators",
    ],
    answer: 1,
    explanation: "The Pareto front is the objective-space representation of non-dominated solutions. The corresponding set in decision space is called the Pareto-optimal set.",
  },
  {
    topic: "Pareto front",
    question: "Why might a decision-maker select a solution away from the extreme ends of a Pareto front?",
    options: [
      "It may offer a more acceptable balance between competing objectives",
      "It always dominates every other solution",
      "It has no objective values",
      "It removes the need for constraints",
    ],
    answer: 0,
    explanation: "A middle solution may provide a practical compromise. The final choice depends on preferences, requirements and constraints.",
  },
  {
    topic: "Performance measures",
    question: "What does convergence generally mean in multiobjective evolutionary optimisation?",
    options: [
      "Moving toward the true Pareto front",
      "Increasing the number of objectives",
      "Removing all diversity",
      "Randomising the objective functions",
    ],
    answer: 0,
    explanation: "Convergence concerns how close the obtained non-dominated solutions are to the true Pareto front.",
  },
  {
    topic: "Performance measures",
    question: "What does diversity measure in a Pareto-based population?",
    options: [
      "The number of source-code files",
      "How well solutions are distributed across the front",
      "The execution speed only",
      "The number of constraints",
    ],
    answer: 1,
    explanation: "Diversity concerns the spread and distribution of solutions. A diverse population can represent more trade-off alternatives.",
  },
  {
    topic: "Multimodal optimisation",
    question: "A multimodal optimisation problem contains:",
    options: [
      "Only one possible candidate",
      "Multiple local optima or peaks",
      "No objective function",
      "Only linear constraints",
    ],
    answer: 1,
    explanation: "A multimodal landscape contains multiple optima, which may include several local optima and one or more global optima.",
  },
  {
    topic: "Multimodal optimisation",
    question: "What is a global optimum?",
    options: [
      "The best solution in the entire feasible search space",
      "The best solution among immediate neighbours only",
      "The first solution generated",
      "A random point in the search space",
    ],
    answer: 0,
    explanation: "A global optimum is at least as good as every other feasible solution for the stated objective.",
  },
  {
    topic: "Multimodal optimisation",
    question: "What is a local optimum?",
    options: [
      "The best solution across the entire search space",
      "A solution better than nearby alternatives, but not necessarily globally best",
      "A solution that violates every constraint",
      "A solution with no fitness value",
    ],
    answer: 1,
    explanation: "A local optimum is optimal within a neighbourhood. A better solution may exist elsewhere in the search space.",
  },
  {
    topic: "Diversity and niching",
    question: "What is premature convergence?",
    options: [
      "The algorithm discovers every possible optimum",
      "The population loses diversity too early and concentrates in limited regions",
      "The algorithm never evaluates fitness",
      "The objective functions become identical",
    ],
    answer: 1,
    explanation: "Premature convergence can cause an algorithm to focus on one region before exploring other promising regions.",
  },
  {
    topic: "Diversity and niching",
    question: "What is the purpose of niching methods?",
    options: [
      "To preserve multiple distinct solution regions",
      "To remove every candidate solution",
      "To increase the number of constraints",
      "To stop selection permanently",
    ],
    answer: 0,
    explanation: "Niching methods promote diversity by encouraging separate groups of solutions to occupy different regions or niches.",
  },
  {
    topic: "Evolutionary algorithms",
    question: "Which operator introduces new variation into an evolutionary population?",
    options: [
      "Mutation",
      "Sorting only",
      "Displaying results",
      "Stopping criteria",
    ],
    answer: 0,
    explanation: "Mutation modifies candidate solutions and helps introduce new variation. Crossover also creates variation by recombining parent solutions.",
  },
  {
    topic: "NSGA-II",
    question: "What is the main purpose of non-dominated sorting in NSGA-II?",
    options: [
      "Assign solutions to different Pareto ranks",
      "Calculate the computer's memory",
      "Remove all objective functions",
      "Sort candidates by their names",
    ],
    answer: 0,
    explanation: "Non-dominated sorting organises solutions into fronts. Front 1 contains non-dominated solutions; subsequent fronts are identified after removing earlier fronts.",
  },
  {
    topic: "NSGA-II",
    question: "What does crowding distance estimate in NSGA-II?",
    options: [
      "The number of generations remaining",
      "The density of solutions around a candidate within a front",
      "The number of decision variables",
      "The execution time of mutation",
    ],
    answer: 1,
    explanation: "Crowding distance estimates local solution density. A larger distance indicates a less crowded region and helps preserve diversity.",
  },
  {
    topic: "NSGA-II",
    question: "What is elitism in NSGA-II?",
    options: [
      "Discarding all parent solutions",
      "Selecting from the combined parent and offspring populations",
      "Keeping only randomly generated solutions",
      "Removing the objective functions",
    ],
    answer: 1,
    explanation: "NSGA-II combines parent and offspring populations and selects the next generation from this combined pool, helping preserve high-quality solutions.",
  },
  {
    topic: "Applications",
    question: "Which is an example of a multiobjective engineering problem?",
    options: [
      "Minimising cost and emissions while maintaining safety",
      "Changing a variable name",
      "Displaying a static image",
      "Sorting a list alphabetically",
    ],
    answer: 0,
    explanation: "Engineering design commonly involves conflicting objectives such as cost, emissions, performance, weight and safety.",
  },
  {
    topic: "Integrated concepts",
    question: "Which statement best distinguishes multimodal from multiobjective optimisation?",
    options: [
      "Multimodal concerns multiple optima; multiobjective concerns multiple objectives",
      "They always mean exactly the same thing",
      "Multiobjective always has one decision variable",
      "Multimodal problems cannot use evolutionary algorithms",
    ],
    answer: 0,
    explanation: "Multimodal describes the presence of multiple optima in a search landscape. Multiobjective describes optimisation involving multiple objective functions. A problem can have both properties.",
  },
];

/* Shared components */

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function FormulaCard({ title, formula, explanation }) {
  return (
    <div className="formula-card">
      <span className="eyebrow">{title}</span>
      <div className="formula">{formula}</div>
      <p>{explanation}</p>
    </div>
  );
}

function InfoCard({ number, icon: Icon, title, children }) {
  return (
    <article className="concept-card">
      <span className="concept-number">{number}</span>
      <Icon className="concept-icon" />
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

/* Pareto calculations */

function dominates(a, b) {
  return (
    a.x <= b.x &&
    a.y <= b.y &&
    (a.x < b.x || a.y < b.y)
  );
}

function getParetoFront(points) {
  return points.filter(
    (candidate) =>
      !points.some(
        (other) =>
          other.id !== candidate.id &&
          dominates(other, candidate)
      )
  );
}

/* Pareto interactive lab */

function ParetoLab() {
  const [points, setPoints] = useState(initialPoints);
  const [selected, setSelected] = useState("A");
  const [showFront, setShowFront] = useState(true);
  const [dragging, setDragging] = useState(null);

  const selectedPoint = points.find((p) => p.id === selected);
  const front = useMemo(() => getParetoFront(points), [points]);
  const frontIds = new Set(front.map((p) => p.id));

  const selectedIsDominated = selectedPoint
    ? points.some(
        (p) =>
          p.id !== selectedPoint.id &&
          dominates(p, selectedPoint)
      )
    : false;

  function reset() {
    setPoints(initialPoints);
    setSelected("A");
    setDragging(null);
  }

  function updatePointFromPointer(event) {
    if (!dragging) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const svgX = ((event.clientX - rect.left) / rect.width) * 600;
    const svgY = ((event.clientY - rect.top) / rect.height) * 390;

    const x = Math.max(0, Math.min(100, (svgX - 42) / 5.1));
    const y = Math.max(0, Math.min(100, (340 - svgY) / 3.15));

    setPoints((current) =>
      current.map((p) =>
        p.id === dragging
          ? { ...p, x: Math.round(x), y: Math.round(y) }
          : p
      )
    );
  }

  function startDragging(event, id) {
    event.preventDefault();
    setSelected(id);
    setDragging(id);
    event.currentTarget.ownerSVGElement?.setPointerCapture(event.pointerId);
  }

  return (
    <div className="lab-card">
      <div className="lab-toolbar">
        <div>
          <span className="eyebrow">INTERACTIVE EXPERIMENT</span>
          <h3>Explore the Pareto front</h3>
          <p>
            Select a candidate or drag it around the chart. The Pareto front
            and dominance status are recalculated automatically.
          </p>
        </div>
        <button className="icon-button" onClick={reset}>
          <RotateCcw size={17} /> Reset
        </button>
      </div>

      <div className="chart-layout">
        <div className="pareto-chart">
          <div className="chart-y-label">Objective 2 · minimise</div>
          <svg
            viewBox="0 0 600 390"
            role="img"
            aria-label="Draggable Pareto scatter plot"
            style={{ touchAction: "none" }}
            onPointerMove={updatePointFromPointer}
            onPointerUp={() => setDragging(null)}
            onPointerCancel={() => setDragging(null)}
          >
            <defs>
              <pattern id="paretoGrid" width="51" height="31.5" patternUnits="userSpaceOnUse">
                <path
                  d="M 51 0 L 0 0 0 31.5"
                  fill="none"
                  stroke="currentColor"
                  opacity=".14"
                />
              </pattern>
            </defs>

            <rect x="42" y="15" width="510" height="315" fill="url(#paretoGrid)" />
            <path d="M42 340 H552 M42 15 V340" stroke="currentColor" strokeWidth="1.5" opacity=".7" />

            {[0, 20, 40, 60, 80, 100].map((v) => (
              <g key={v} opacity=".6" fontSize="10" fill="currentColor">
                <text x={42 + v * 5.1} y="357" textAnchor="middle">{v}</text>
                <text x="31" y={340 - v * 3.15 + 3} textAnchor="end">{v}</text>
              </g>
            ))}

            {showFront && front.length > 1 && (
              <polyline
                points={front
                  .slice()
                  .sort((a, b) => a.x - b.x)
                  .map((p) => `${42 + p.x * 5.1},${340 - p.y * 3.15}`)
                  .join(" ")}
                fill="none"
                stroke="#45e3f5"
                strokeWidth="3"
                strokeDasharray="7 6"
              />
            )}

            {points.map((point) => {
              const cx = 42 + point.x * 5.1;
              const cy = 340 - point.y * 3.15;
              const active = point.id === selected;
              const isFront = frontIds.has(point.id);

              return (
                <g key={point.id}>
                  {active && (
                    <circle cx={cx} cy={cy} r="17" fill="#45e3f5" opacity=".18" />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={active ? 9 : 7}
                    fill={isFront ? "#45e3f5" : "#ff806e"}
                    stroke="white"
                    strokeWidth="2"
                    style={{ cursor: "grab", touchAction: "none" }}
                    onPointerDown={(event) => startDragging(event, point.id)}
                    onClick={() => setSelected(point.id)}
                  />
                  <text
                    x={cx + 11}
                    y={cy - 10}
                    fontSize="12"
                    fontWeight="700"
                    fill="currentColor"
                    pointerEvents="none"
                  >
                    {point.id}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="chart-x-label">Objective 1 · minimise</div>
          <div className="chart-legend">
            <span><i className="legend-dot blue" /> Non-dominated</span>
            <span><i className="legend-dot orange" /> Dominated</span>
            <span><i className="legend-line" /> Calculated front</span>
          </div>
        </div>

        <aside className="point-panel">
          <span className="eyebrow">SELECTED CANDIDATE</span>
          <div className="point-letter">{selected}</div>
          <h4>{selectedIsDominated ? "Dominated solution" : "Non-dominated solution"}</h4>
          <p>Current objective values</p>
          <div className="metric-row">
            <span>Objective 1</span>
            <strong>{selectedPoint?.x}</strong>
          </div>
          <div className="metric-row">
            <span>Objective 2</span>
            <strong>{selectedPoint?.y}</strong>
          </div>
          <div className="metric-row">
            <span>Pareto front members</span>
            <strong>{front.length}</strong>
          </div>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={showFront}
              onChange={(e) => setShowFront(e.target.checked)}
            />
            Show calculated front
          </label>
          <p className="small-note">
            Both objectives are minimised. A solution is dominated if another
            candidate is no worse in both objectives and strictly better in at
            least one.
          </p>
        </aside>
      </div>

      <div className="experiment-explanation">
        <h4>What to experiment with</h4>
        <ol>
          <li>Drag a dominated point toward the bottom-left corner.</li>
          <li>Observe whether it becomes non-dominated.</li>
          <li>Move a front member behind another candidate.</li>
          <li>Notice how the calculated front changes immediately.</li>
        </ol>
      </div>
    </div>
  );
}

/* Multimodal search lab */

function LandscapeLab() {
  const [running, setRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [spread, setSpread] = useState(12);
  const [population, setPopulation] = useState(36);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setGeneration((g) => g + 1);
    }, 650);
    return () => window.clearInterval(timer);
  }, [running]);

  const progress = Math.min(generation / 35, 1);

  const particles = useMemo(() => {
    return Array.from({ length: population }, (_, i) => {
      const cluster = i % 3;
      const centers = [18, 50, 82];
      const phase = i * 2.13 + generation * 0.31;
      const localSpread = spread * (1 - progress * 0.35);

      return {
        id: i,
        x: Math.max(3, Math.min(97, centers[cluster] + Math.sin(phase) * localSpread)),
        y: Math.max(10, Math.min(95, 74 - progress * 15 + Math.cos(phase * 1.4) * localSpread * 0.8)),
        cluster,
      };
    });
  }, [generation, population, progress, spread]);

  return (
    <div className="lab-card">
      <div className="lab-toolbar">
        <div>
          <span className="eyebrow">MULTIMODAL SEARCH SIMULATOR</span>
          <h3>Discover multiple optima</h3>
          <p>
            Observe candidate groups exploring three different regions of a
            multimodal landscape.
          </p>
        </div>
        <div className="button-row">
          <button className="primary-button" onClick={() => setRunning((v) => !v)}>
            {running ? "Pause" : <><Play size={15} /> Run search</>}
          </button>
          <button
            className="icon-button"
            onClick={() => {
              setRunning(false);
              setGeneration(0);
            }}
          >
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>

      <div className="landscape">
        <svg viewBox="0 0 700 320" role="img" aria-label="Multimodal fitness landscape">
          <defs>
            <linearGradient id="landscapeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#45e3f5" stopOpacity=".65" />
              <stop offset="100%" stopColor="#45e3f5" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <path
            d="M20 270 C65 270 85 225 112 165 C137 105 163 120 190 190 C216 250 255 248 290 165 C325 75 355 25 385 90 C420 160 445 238 485 200 C525 160 550 75 590 70 C630 65 645 180 680 270 Z"
            fill="url(#landscapeFill)"
            stroke="#45e3f5"
            strokeWidth="3"
          />
          <path d="M20 270 H680" stroke="currentColor" opacity=".5" />
          <text x="105" y="90" fill="currentColor" fontSize="12" fontWeight="700">LOCAL OPTIMUM</text>
          <text x="345" y="25" fill="#45e3f5" fontSize="12" fontWeight="700">GLOBAL OPTIMUM</text>
          <text x="550" y="45" fill="currentColor" fontSize="12" fontWeight="700">LOCAL OPTIMUM</text>

          {particles.map((p) => (
            <motion.circle
              key={p.id}
              cx={20 + p.x * 6.6}
              cy={p.y * 2.7}
              r="4.5"
              fill={["#ff806e", "#45e3f5", "#9b8cff"][p.cluster]}
              stroke="white"
              strokeWidth="1"
              animate={{ cx: 20 + p.x * 6.6, cy: p.y * 2.7 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
            />
          ))}
        </svg>
        <div className="landscape-footer">
          <span>Generation: <strong>{generation}</strong></span>
          <span>Three candidate regions</span>
        </div>
      </div>

      <div className="slider-control">
        <label htmlFor="explorationSpread">Exploration spread</label>
        <input
          id="explorationSpread"
          type="range"
          min="3"
          max="22"
          value={spread}
          onChange={(e) => setSpread(Number(e.target.value))}
        />
        <strong>{spread}</strong>
      </div>

      <div className="slider-control">
        <label htmlFor="populationSize">Population size</label>
        <input
          id="populationSize"
          type="range"
          min="12"
          max="72"
          step="6"
          value={population}
          onChange={(e) => setPopulation(Number(e.target.value))}
        />
        <strong>{population}</strong>
      </div>

      <p className="small-note">
        Teaching simulation: the groups are deliberately distributed around
        separate peaks to illustrate diversity. This is not a numerical
        implementation of a particular niching algorithm.
      </p>
    </div>
  );
}

/* NSGA-II calculations */

const basePopulation = [
  { id: "P1", x: 12, y: 82 },
  { id: "P2", x: 18, y: 66 },
  { id: "P3", x: 25, y: 55 },
  { id: "P4", x: 31, y: 75 },
  { id: "P5", x: 36, y: 42 },
  { id: "P6", x: 44, y: 35 },
  { id: "P7", x: 51, y: 57 },
  { id: "P8", x: 59, y: 27 },
  { id: "P9", x: 68, y: 45 },
  { id: "P10", x: 75, y: 18 },
  { id: "P11", x: 83, y: 60 },
  { id: "P12", x: 90, y: 35 },
];

function rankPopulation(population) {
  const remaining = [...population];
  const fronts = [];
  let rank = 1;

  while (remaining.length) {
    const currentFront = remaining.filter(
      (candidate) =>
        !remaining.some(
          (other) =>
            other.id !== candidate.id &&
            dominates(other, candidate)
        )
    );

    if (!currentFront.length) break;

    fronts.push(currentFront.map((p) => ({ ...p, rank })));

    const ids = new Set(currentFront.map((p) => p.id));
    for (let i = remaining.length - 1; i >= 0; i--) {
      if (ids.has(remaining[i].id)) remaining.splice(i, 1);
    }

    rank += 1;
  }

  return fronts;
}

function calculateCrowdingDistance(front) {
  const distances = new Map(front.map((p) => [p.id, 0]));

  if (front.length <= 2) {
    front.forEach((p) => distances.set(p.id, Infinity));
    return distances;
  }

  ["x", "y"].forEach((objective) => {
    const sorted = [...front].sort((a, b) => a[objective] - b[objective]);
    const min = sorted[0][objective];
    const max = sorted[sorted.length - 1][objective];

    distances.set(sorted[0].id, Infinity);
    distances.set(sorted[sorted.length - 1].id, Infinity);

    if (max === min) return;

    for (let i = 1; i < sorted.length - 1; i++) {
      const previous = sorted[i - 1][objective];
      const next = sorted[i + 1][objective];
      const current = distances.get(sorted[i].id);

      if (Number.isFinite(current)) {
        distances.set(
          sorted[i].id,
          current + (next - previous) / (max - min)
        );
      }
    }
  });

  return distances;
}

function EvolutionLab() {
  const [generation, setGeneration] = useState(0);
  const [population, setPopulation] = useState(basePopulation);

  const fronts = useMemo(() => rankPopulation(population), [population]);
  const firstFront = fronts[0] || [];
  const crowding = useMemo(
    () => calculateCrowdingDistance(firstFront),
    [firstFront]
  );

  function advanceGeneration() {
    setGeneration((g) => g + 1);

    setPopulation((current) =>
      current.map((p, i) => {
        const phase = (generation + 1) * 0.65 + i * 1.7;
        return {
          ...p,
          x: Math.max(3, Math.min(97, Math.round(p.x + Math.sin(phase) * 5))),
          y: Math.max(3, Math.min(97, Math.round(p.y + Math.cos(phase * 1.2) * 5))),
        };
      })
    );
  }

  function reset() {
    setGeneration(0);
    setPopulation(basePopulation);
  }

  return (
    <div className="lab-card">
      <div className="lab-toolbar">
        <div>
          <span className="eyebrow">NSGA-II CONCEPT SIMULATOR</span>
          <h3>Non-dominated sorting and diversity</h3>
          <p>
            Inspect Pareto ranks and crowding distance. Advance the population
            to see how candidate objective values change.
          </p>
        </div>
        <div className="button-row">
          <button className="primary-button" onClick={advanceGeneration}>
            <Play size={15} /> Next generation
          </button>
          <button className="icon-button" onClick={reset}>
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>

      <div className="sim-controls">
        <div><span>Generation</span><strong>{generation}</strong></div>
        <div><span>First front size</span><strong>{firstFront.length}</strong></div>
        <div><span>Number of fronts</span><strong>{fronts.length}</strong></div>
      </div>

      <div className="nsga-explainer">
        <div>
          <span className="eyebrow">STEP 1</span>
          <h4>Non-dominated sorting</h4>
          <p>
            Candidates are grouped into fronts. Front 1 contains solutions
            that are not dominated by any other candidate in the population.
          </p>
        </div>
        <div>
          <span className="eyebrow">STEP 2</span>
          <h4>Crowding distance</h4>
          <p>
            Crowding distance estimates how isolated a candidate is relative
            to its neighbours across the objectives.
          </p>
        </div>
      </div>

      <div className="nsga-table-wrap">
        <table className="nsga-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Objective 1</th>
              <th>Objective 2</th>
              <th>Front rank</th>
              <th>Crowding distance</th>
            </tr>
          </thead>
          <tbody>
            {population.map((p) => {
              const rank = fronts.findIndex(
                (f) => f.some((v) => v.id === p.id)
              ) + 1;
              const distance = rank === 1 ? crowding.get(p.id) : undefined;

              return (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.x}</td>
                  <td>{p.y}</td>
                  <td><strong>{rank || "—"}</strong></td>
                  <td>
                    {distance === Infinity
                      ? "Boundary"
                      : distance === undefined
                        ? "—"
                        : distance.toFixed(3)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="small-note">
        This is a teaching demonstration of non-dominated sorting and crowding
        distance, not a complete NSGA-II implementation. It does not perform
        genetic crossover, mutation, or elitist environmental selection.
      </p>
    </div>
  );
}

/* Mock examination — unlimited time */

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const score = examQuestions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const answeredCount = Object.keys(answers).length;
  const percentage = Math.round((score / examQuestions.length) * 100);

  const topicResults = useMemo(() => {
    const groups = {};

    examQuestions.forEach((question, index) => {
      if (!groups[question.topic]) {
        groups[question.topic] = { correct: 0, total: 0 };
      }

      groups[question.topic].total += 1;

      if (answers[index] === question.answer) {
        groups[question.topic].correct += 1;
      }
    });

    return groups;
  }, [answers]);

  function restart() {
    setAnswers({});
    setSubmitted(false);
    setReviewMode(false);
  }

  return (
    <div className="quiz-card">
      <div className="quiz-top">
        <span className="eyebrow">MOCK EXAMINATION</span>
        <h3>Test your understanding</h3>
        <p>
          20 multiple-choice questions covering multiobjective optimisation,
          Pareto dominance, multimodal search, diversity and NSGA-II.
        </p>

        <div className="exam-meta">
          <div>
            <span>Questions</span>
            <strong>20</strong>
          </div>
          <div>
            <span>Time limit</span>
            <strong>No limit</strong>
          </div>
          <div>
            <span>Marks</span>
            <strong>20</strong>
          </div>
        </div>

        <div className="progress-track">
          <span style={{ width: `${(answeredCount / examQuestions.length) * 100}%` }} />
        </div>
        <small>{answeredCount} of {examQuestions.length} answered</small>
      </div>

      {examQuestions.map((question, index) => {
        const isCorrect = answers[index] === question.answer;

        if (reviewMode && isCorrect) return null;

        return (
          <div className="question" key={index}>
            <div className="question-heading">
              <span className="eyebrow">
                QUESTION {index + 1} · {question.topic}
              </span>

              {submitted && (
                <span className={isCorrect ? "question-result correct-text" : "question-result incorrect-text"}>
                  {isCorrect ? "Correct" : "Review"}
                </span>
              )}
            </div>

            <h4>{question.question}</h4>

            <div className="answer-list">
              {question.options.map((option, optionIndex) => {
                const chosen = answers[index] === optionIndex;
                const correctAnswer = submitted && optionIndex === question.answer;
                const incorrectChoice =
                  submitted && chosen && optionIndex !== question.answer;

                return (
                  <button
                    key={optionIndex}
                    className={[
                      "answer-option",
                      chosen ? "chosen" : "",
                      correctAnswer ? "correct" : "",
                      incorrectChoice ? "incorrect" : "",
                    ].join(" ")}
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((old) => ({
                        ...old,
                        [index]: optionIndex,
                      }))
                    }
                  >
                    <span>{String.fromCharCode(65 + optionIndex)}</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <p className="explanation">
                <strong>{isCorrect ? "Correct." : "Explanation:"}</strong>{" "}
                {question.explanation}
              </p>
            )}

            {submitted && answers[index] === undefined && (
              <p className="explanation">
                <strong>Not answered.</strong> Correct answer:{" "}
                {String.fromCharCode(65 + question.answer)}.
              </p>
            )}
          </div>
        );
      })}

      {submitted && (
        <div className="exam-results">
          <span className="eyebrow">YOUR RESULT</span>
          <h3>{score} / {examQuestions.length}</h3>
          <p>{percentage}% correct</p>
          <p>
            {percentage >= 80
              ? "Strong understanding. Review any incorrect answers to reinforce the concepts."
              : percentage >= 60
                ? "Good progress. Revisit the topics where you lost marks."
                : "Review the learning sections and try the exam again."}
          </p>

          <h4>Performance by topic</h4>

          {Object.entries(topicResults).map(([topic, result]) => (
            <div className="topic-result" key={topic}>
              <div>
                <span>{topic}</span>
                <strong>{result.correct}/{result.total}</strong>
              </div>
              <div className="progress-track">
                <span
                  style={{
                    width: `${(result.correct / result.total) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="quiz-actions">
        {submitted ? (
          <>
            <button
              className="secondary-button"
              onClick={() => setReviewMode((v) => !v)}
            >
              {reviewMode ? "Show all questions" : "Review incorrect answers"}
            </button>
            <button className="primary-button" onClick={restart}>
              <RotateCcw size={15} /> Retake exam
            </button>
          </>
        ) : (
          <button
            className="primary-button"
            disabled={answeredCount !== examQuestions.length}
            onClick={() => setSubmitted(true)}
          >
            Submit examination
          </button>
        )}
      </div>

      {!submitted && (
        <p className="small-note">
          Take your time. Answer all 20 questions before submitting your examination.
          There is no time limit.
        </p>
      )}
    </div>
  );
}

/* Main application */

function App() {
  const [active, setActive] = useState("introduction");
  const [mobileOpen, setMobileOpen] = useState(false);

  function goTo(id) {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach(([, id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <header className="navbar">
        <button className="brand" onClick={() => goTo("introduction")}>
          <span className="brand-mark"><Atom size={21} /></span>
          <span>
            <strong>Evolutionary</strong>
            <small>COMPUTING LAB</small>
          </span>
        </button>

        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          {sections.map(([label, id]) => (
            <button
              key={id}
              className={active === id ? "nav-link active" : "nav-link"}
              onClick={() => goTo(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <button className="nav-cta" onClick={() => goTo("pareto")}>
          Explore lab <ArrowRight size={15} />
        </button>

        <button
          className="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="introduction">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="live-dot" /> AN INTERACTIVE LEARNING JOURNEY
            </span>

            <h1>
              When one answer
              <br />
              isn't <em>enough.</em>
            </h1>

            <p className="hero-description">
              Explore how evolutionary algorithms solve problems with
              competing objectives and discover multiple optimal solutions
              through interactive experiments.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => goTo("multiobjective")}
              >
                Start learning <ArrowRight size={16} />
              </button>
              <button
                className="secondary-button"
                onClick={() => goTo("pareto")}
              >
                <Activity size={16} /> Open Pareto lab
              </button>
            </div>

            <div className="hero-facts">
              <div><strong>02</strong><span>Core problem types</span></div>
              <div><strong>04</strong><span>Interactive experiments</span></div>
              <div><strong>20</strong><span>Exam questions</span></div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-label">
              <span className="live-dot" /> SEARCH SPACE / LIVE CONCEPT
            </div>

            <svg viewBox="0 0 520 430" className="hero-svg" aria-label="Illustration of candidate solutions">
              <defs>
                <radialGradient id="heroGlow">
                  <stop stopColor="#45e3f5" stopOpacity=".3" />
                  <stop offset="1" stopColor="#45e3f5" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="260" cy="205" r="180" fill="url(#heroGlow)" />

              {[0, 1, 2, 3].map((v) => (
                <ellipse
                  key={v}
                  cx="260"
                  cy="205"
                  rx={75 + v * 37}
                  ry={34 + v * 22}
                  transform="rotate(-25 260 205)"
                  fill="none"
                  stroke="currentColor"
                  opacity=".35"
                  strokeDasharray="3 7"
                />
              ))}

              <path
                d="M60 330 Q150 290 215 240 T450 95"
                fill="none"
                stroke="#45e3f5"
                strokeWidth="3"
                strokeDasharray="8 8"
              />

              {Array.from({ length: 22 }, (_, i) => (
                <motion.circle
                  key={i}
                  r={i % 5 === 0 ? 6 : 4}
                  fill={i % 3 === 0 ? "#ff806e" : "#45e3f5"}
                  animate={{
                    cx: 80 + ((i * 53 + 30) % 360),
                    cy: 75 + ((i * 79 + 20) % 280),
                  }}
                  transition={{
                    duration: 2 + (i % 4),
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                />
              ))}

              <circle cx="385" cy="125" r="16" fill="#5ce0ae" opacity=".18" />
              <circle cx="385" cy="125" r="7" fill="#5ce0ae" />
              <text x="400" y="120" fill="#5ce0ae" fontSize="12" fontWeight="700">
                OPTIMUM
              </text>
            </svg>

            <div className="visual-caption">
              <span>FIG. 01</span> MULTIPLE CANDIDATE SOLUTIONS IN A SEARCH SPACE
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
            <span className="hero-bottom-line" />
          </div>
        </section>

        <section className="intro-strip">
          <div>
            <span className="eyebrow">THE CENTRAL IDEA</span>
            <h2>Search for a set of good answers, not just one.</h2>
          </div>
          <p>
            Real-world problems often involve conflicting goals. Evolutionary
            computing helps explore the search space and reveal alternatives
            that balance those goals.
          </p>
        </section>

        <section className="content-section" id="multiobjective">
          <SectionHeading
            eyebrow="01 / MULTIOBJECTIVE OPTIMISATION"
            title="Many goals. Different trade-offs."
            description="A solution can perform well in one objective and less well in another. The challenge is to understand the trade-offs."
          />

          <div className="concept-grid">
            <InfoCard number="01" icon={Target} title="Competing objectives">
              Optimise several criteria at the same time, such as cost,
              emissions, speed, energy use or safety.
            </InfoCard>
            <InfoCard number="02" icon={BarChart3} title="Trade-off solutions">
              Improving one objective may require accepting a less favourable
              value in another objective.
            </InfoCard>
            <InfoCard number="03" icon={Layers3} title="Decision alternatives">
              The result is often a collection of non-dominated alternatives
              rather than one universal answer.
            </InfoCard>
          </div>

          <div className="definition-band">
            <div className="definition-symbol">ƒ</div>
            <div>
              <span className="eyebrow">MATHEMATICAL FORMULATION</span>
              <h3>Optimise multiple objective functions</h3>
              <p>
                A general multiobjective optimisation problem can be written
                as an objective vector subject to constraints.
              </p>
              <div className="formula">
                Minimise F(x) = [f₁(x), f₂(x), ..., fₘ(x)]
              </div>
              <p>
                Subject to gᵢ(x) ≤ 0 and hⱼ(x) = 0, where x is a decision
                vector and m is the number of objectives.
              </p>
            </div>
          </div>

          <div className="learning-grid">
            <FormulaCard
              title="DECISION SPACE"
              formula="x ∈ Ω"
              explanation="The decision space contains candidate decisions that satisfy the problem's variable definitions and constraints."
            />
            <FormulaCard
              title="OBJECTIVE SPACE"
              formula="F(x) ∈ ℝᵐ"
              explanation="Each feasible decision maps to a point in objective space, where each coordinate represents one objective value."
            />
          </div>

          <div className="worked-example">
            <span className="eyebrow">WORKED EXAMPLE</span>
            <h3>Choosing a delivery vehicle</h3>
            <p>
              Imagine two objectives: minimise operating cost and minimise
              carbon emissions. A low-cost vehicle may produce more emissions,
              while a cleaner vehicle may cost more to operate.
            </p>
            <div className="example-table">
              <div><strong>Vehicle</strong><strong>Cost index ↓</strong><strong>Emission index ↓</strong></div>
              <div><span>A</span><span>30</span><span>70</span></div>
              <div><span>B</span><span>45</span><span>40</span></div>
              <div><span>C</span><span>60</span><span>25</span></div>
            </div>
            <p>
              None of these three vehicles dominates another: each offers a
              different balance between cost and emissions. A decision-maker
              must choose based on priorities and requirements.
            </p>
          </div>
        </section>

        <section className="content-section tinted" id="pareto">
          <SectionHeading
            eyebrow="02 / PARETO OPTIMISATION"
            title="Understand the Pareto front."
            description="Pareto dominance helps distinguish solutions that are clearly worse from alternatives that represent different trade-offs."
          />

          <div className="rule-grid">
            <div>
              <span className="rule-icon"><CheckCircle2 /></span>
              <h3>Dominance</h3>
              <p>
                For minimisation, A dominates B when A is no worse in every
                objective and strictly better in at least one.
              </p>
            </div>
            <div>
              <span className="rule-icon orange"><Activity /></span>
              <h3>Non-dominated</h3>
              <p>
                Neither solution dominates the other. Each has an advantage in
                at least one objective.
              </p>
            </div>
            <div>
              <span className="rule-icon green"><TrendingUp /></span>
              <h3>Pareto front</h3>
              <p>
                The set of non-dominated solutions in objective space forms
                the Pareto front.
              </p>
            </div>
          </div>

          <FormulaCard
            title="PARETO DOMINANCE · MINIMISATION"
            formula="A ≺ B ⇔ fᵢ(A) ≤ fᵢ(B) for all i, and fⱼ(A) < fⱼ(B) for at least one j"
            explanation="A must be no worse in every objective and strictly better in at least one. If one solution is better in one objective but worse in another, neither dominates the other."
          />

          <div className="worked-example">
            <span className="eyebrow">NUMERICAL EXAMPLE</span>
            <h3>Determine whether one solution dominates another</h3>
            <p>
              Consider minimising two objectives. A = (4, 6) and B = (5, 8).
              Since 4 is less than 5 and 6 is less than 8, A dominates B.
            </p>
            <p>
              Now consider C = (3, 9) and D = (6, 4). C has a better first
              objective, but D has a better second objective. Neither
              dominates the other.
            </p>
          </div>

          <ParetoLab />

          <div className="learning-grid">
            <FormulaCard
              title="PARETO-OPTIMAL SET"
              formula="P* = {x ∈ Ω | ¬∃y ∈ Ω : y ≺ x}"
              explanation="The Pareto-optimal set contains feasible decision vectors that are not dominated by another feasible decision vector."
            />
            <FormulaCard
              title="PARETO FRONT"
              formula="PF = {F(x) | x ∈ P*}"
              explanation="The Pareto front is the image of the Pareto-optimal set in objective space. The two terms describe related but different spaces."
            />
          </div>
        </section>

        <section className="content-section" id="multimodal">
          <SectionHeading
            eyebrow="03 / MULTIMODAL OPTIMISATION"
            title="One landscape. Multiple peaks."
            description="Multimodal optimisation searches for multiple distinct optima, rather than converging on only one promising region."
          />

          <div className="two-column">
            <div className="text-column">
              <h3>What makes a problem multimodal?</h3>
              <p>
                A fitness landscape may contain several local optima and one
                or more global optima. A search method that focuses too early
                on one region may overlook other useful solutions.
              </p>

              <div className="term-row">
                <span className="term-dot orange" />
                <div>
                  <strong>Local optimum</strong>
                  <p>
                    A solution better than nearby alternatives, but not
                    necessarily the best overall.
                  </p>
                </div>
              </div>

              <div className="term-row">
                <span className="term-dot blue" />
                <div>
                  <strong>Global optimum</strong>
                  <p>
                    The best solution across the entire feasible search space
                    for the stated objective.
                  </p>
                </div>
              </div>

              <div className="term-row">
                <span className="term-dot green" />
                <div>
                  <strong>Niching</strong>
                  <p>
                    Diversity-preserving techniques that help maintain
                    solutions in different regions.
                  </p>
                </div>
              </div>
            </div>

            <div className="landscape-note">
              <Brain size={28} />
              <h3>Why preserve diversity?</h3>
              <p>
                Different regions may contain different high-quality
                solutions. Maintaining diversity can help prevent premature
                convergence and support discovery of multiple optima.
              </p>
            </div>
          </div>

          <div className="worked-example">
            <span className="eyebrow">IMPORTANT DISTINCTION</span>
            <h3>Multimodal versus multiobjective</h3>
            <p>
              Multimodal optimisation is concerned with finding multiple
              optima in a search landscape. Multiobjective optimisation is
              concerned with optimising several objective functions
              simultaneously. A problem can be both multimodal and
              multiobjective.
            </p>
          </div>

          <LandscapeLab />
        </section>

        <section className="content-section tinted" id="algorithm">
          <SectionHeading
            eyebrow="04 / EVOLUTIONARY ALGORITHMS"
            title="Evolution through selection."
            description="Evolutionary algorithms iteratively evaluate and improve a population of candidate solutions."
          />

          <div className="algorithm-flow">
            {[
              ["01", "Initialise", "Create an initial population of candidate solutions."],
              ["02", "Evaluate", "Measure each candidate against the objective functions."],
              ["03", "Select", "Prefer candidates using fitness, ranking and diversity information."],
              ["04", "Generate", "Create offspring using crossover and mutation operators."],
              ["05", "Replace", "Form the next generation and repeat until a stopping condition is met."],
            ].map(([number, title, description], index) => (
              <div className="flow-step" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                {index < 4 && <ChevronRight className="flow-arrow" />}
              </div>
            ))}
          </div>

          <div className="nsga-card">
            <div className="nsga-copy">
              <span className="eyebrow">A POPULAR MULTIOBJECTIVE METHOD</span>
              <h3>NSGA-II</h3>
              <p>
                Non-dominated Sorting Genetic Algorithm II is a widely used
                multiobjective evolutionary algorithm. It combines Pareto
                ranking with a diversity-preservation mechanism.
              </p>
              <ul>
                <li>
                  <strong>Non-dominated sorting:</strong> organises solutions
                  into Pareto fronts.
                </li>
                <li>
                  <strong>Crowding distance:</strong> estimates how isolated a
                  solution is within its front.
                </li>
                <li>
                  <strong>Elitist replacement:</strong> selects the next
                  generation from combined parent and offspring populations.
                </li>
              </ul>
            </div>

            <div className="nsga-diagram">
              <div>Parent population + offspring</div>
              <ArrowDown />
              <div>Non-dominated sorting</div>
              <ArrowDown />
              <div>Crowding distance</div>
              <ArrowDown />
              <div className="diagram-highlight">Elitist selection → next generation</div>
            </div>
          </div>

          <div className="worked-example">
            <span className="eyebrow">CROWDING DISTANCE</span>
            <h3>How does it preserve diversity?</h3>
            <p>
              For each objective, solutions in a front are sorted by their
              objective values. Boundary solutions are assigned an infinite
              crowding distance. For an interior solution, the normalised
              difference between its neighbouring objective values is added
              to its distance.
            </p>
            <div className="formula">
              dᵢ = Σₘ (fₘ(i + 1) − fₘ(i − 1)) / (fₘ(max) − fₘ(min))
            </div>
            <p>
              In a tie between solutions of the same rank, a larger crowding
              distance is generally preferred because it helps preserve
              solutions from less crowded regions.
            </p>
          </div>

          <EvolutionLab />
        </section>

        <section className="content-section" id="applications">
          <SectionHeading
            eyebrow="05 / REAL-WORLD APPLICATIONS"
            title="Where do these ideas matter?"
            description="Many engineering and planning problems require balancing several objectives and exploring alternative solutions."
          />

          <div className="application-grid">
            <article>
              <div className="application-icon"><Cpu /></div>
              <span>01 / ENGINEERING</span>
              <h3>Vehicle design</h3>
              <p>
                Balance vehicle weight, manufacturing cost, energy efficiency
                and safety performance.
              </p>
            </article>

            <article>
              <div className="application-icon"><Zap /></div>
              <span>02 / ENERGY</span>
              <h3>Power systems</h3>
              <p>
                Consider generation cost, emissions, demand and operating
                constraints in energy scheduling.
              </p>
            </article>

            <article>
              <div className="application-icon"><Gauge /></div>
              <span>03 / TRANSPORT</span>
              <h3>Route planning</h3>
              <p>
                Explore alternatives that balance travel time, distance,
                fuel consumption and reliability.
              </p>
            </article>

            <article>
              <div className="application-icon"><Sparkles /></div>
              <span>04 / AI & DESIGN</span>
              <h3>Model optimisation</h3>
              <p>
                Balance predictive performance, computational cost, model
                size and other design criteria.
              </p>
            </article>
          </div>

          <div className="worked-example">
            <span className="eyebrow">WHY EVOLUTIONARY COMPUTING?</span>
            <h3>Exploring complex search spaces</h3>
            <p>
              Population-based evolutionary methods work with multiple
              candidate solutions at the same time. This makes them useful
              for exploring trade-offs and maintaining alternatives in
              different parts of a search space. Their effectiveness still
              depends on representation, operators, parameter settings and
              the problem being solved.
            </p>
          </div>
        </section>

        <section className="content-section tinted" id="quiz">
          <SectionHeading
            eyebrow="06 / RECAP & MOCK EXAM"
            title="Have you mastered the concepts?"
            description="Review the central ideas, then attempt the mock examination at your own pace."
          />

          <div className="recap-grid">
            <div><BookOpen /><h3>Multiobjective</h3><p>Multiple competing objectives and trade-offs.</p></div>
            <div><Target /><h3>Pareto front</h3><p>A set of non-dominated solutions in objective space.</p></div>
            <div><Brain /><h3>Multimodal</h3><p>Finding multiple distinct optima in a search landscape.</p></div>
            <div><Layers3 /><h3>Diversity</h3><p>Maintaining alternatives across different search regions.</p></div>
          </div>

          <Quiz />
        </section>

        <section className="closing-section">
          <span className="eyebrow">END OF LEARNING JOURNEY</span>
          <h2>
            Better optimisation
            <br />
            means <em>better choices.</em>
          </h2>
          <p>
            Evolutionary computing provides a way to explore complex search
            spaces, understand trade-offs and discover diverse solutions.
          </p>
          <button
            className="primary-button"
            onClick={() => goTo("introduction")}
          >
            Back to beginning <ArrowDown className="rotate-up" size={16} />
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="brand footer-brand">
          <span className="brand-mark"><Atom size={20} /></span>
          <span>
            <strong>Evolutionary</strong>
            <small>COMPUTING LAB</small>
          </span>
        </div>
        <span>Interactive learning project · Evolutionary Computing</span>
        <button onClick={() => goTo("introduction")}>Back to top ↑</button>
      </footer>
    </div>
  );
}

export default App;
