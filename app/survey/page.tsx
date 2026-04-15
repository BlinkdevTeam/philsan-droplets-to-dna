"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";
import { s, BRAND } from "../../styles/survey";

// ─── Types ───────────────────────────────────────────────────────────────────

type SurveyForm = {
  email: string;
  sector: string;
  sector_other: string;
  role: string;
  role_other: string;
  years_experience: string;
  relevance_work: number;
  nutrigenomics_applicability: number;
  feed_efficiency_relevance: number;
  industry_alignment: number;
  industry_challenge: string;
  nutrigenomic_clarity: number;
  bioemulsifier_gene_link: number;
  data_credibility: number;
  technical_depth: number;
  science_to_performance: number;
  valuable_concept: string;
  speaker_expertise: number;
  clarity_of_explanation: number;
  industry_examples: number;
  engagement: number;
  practical_translation: number;
  speaker_appreciation: string;
  digestion_understanding: number;
  gene_expression_understanding: number;
  formulation_evaluation: number;
  actionable_insights: number;
  formulation_change: string;
  adoption_likelihood: string;
  adoption_factors: string[];
  adoption_factors_other: string;
  concerns: string[];
  concerns_other: string;
  seminar_organization: number;
  time_allocation: number;
  visual_materials: number;
  audio_quality: number;
  future_topics: string[];
  future_topics_other: string;
  overall_rating: number;
  recommendation_score: number;
  future_seminars: string;
  final_comment: string;
};

type ArrayKeys = "adoption_factors" | "concerns" | "future_topics";

// ─── Constants ────────────────────────────────────────────────────────────────

const initialState: SurveyForm = {
  email: "",
  sector: "",
  sector_other: "",
  role: "",
  role_other: "",
  years_experience: "",
  relevance_work: 0,
  nutrigenomics_applicability: 0,
  feed_efficiency_relevance: 0,
  industry_alignment: 0,
  industry_challenge: "",
  nutrigenomic_clarity: 0,
  bioemulsifier_gene_link: 0,
  data_credibility: 0,
  technical_depth: 0,
  science_to_performance: 0,
  valuable_concept: "",
  speaker_expertise: 0,
  clarity_of_explanation: 0,
  industry_examples: 0,
  engagement: 0,
  practical_translation: 0,
  speaker_appreciation: "",
  digestion_understanding: 0,
  gene_expression_understanding: 0,
  formulation_evaluation: 0,
  actionable_insights: 0,
  formulation_change: "",
  adoption_likelihood: "",
  adoption_factors: [],
  adoption_factors_other: "",
  concerns: [],
  concerns_other: "",
  seminar_organization: 0,
  time_allocation: 0,
  visual_materials: 0,
  audio_quality: 0,
  future_topics: [],
  future_topics_other: "",
  overall_rating: 0,
  recommendation_score: 0,
  future_seminars: "",
  final_comment: "",
};

const SECTIONS = [
  "Participant Profile",
  "Relevance & Value",
  "Technical & Scientific Quality",
  "Speaker Evaluation",
  "Practical Application",
  "Adoption & Industry Impact",
  "Seminar Delivery & Logistics",
  "Future Topics",
  "Overall Feedback",
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionCard({
  title,
  index,
  children,
}: {
  title: string;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <div style={s.card}>
      <div style={s.cardTitleRow}>
        <div style={s.sectionBadge}>{index}</div>
        <h2 style={s.cardTitle}>{title}</h2>
      </div>
      <div style={s.cardBody}>{children}</div>
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p style={s.fieldLabel}>{children}</p>;
}

function ScaleHint() {
  return (
    <div style={s.scaleHint}>
      <span>1 = Poor</span>
      <span>5 = Excellent</span>
    </div>
  );
}

function RatingRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div style={s.ratingBlock}>
      <FieldLabel>{label}</FieldLabel>
      <div style={s.ratingPills}>
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            style={{
              ...s.ratingPill,
              ...(value === num ? s.ratingPillActive : {}),
            }}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}

function RadioGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={s.fieldBlock}>
      <FieldLabel>{label}</FieldLabel>
      <div style={s.optionList}>
        {options.map((opt) => (
          <label key={opt} style={s.optionLabel}>
            <input
              type="radio"
              checked={value === opt}
              onChange={() => onChange(opt)}
              style={s.radioInput}
            />
            <span style={s.optionText}>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function CheckboxGroup({
  label,
  options,
  values,
  onChange,
}: {
  label: string;
  options: string[];
  values: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div style={s.fieldBlock}>
      <FieldLabel>{label}</FieldLabel>
      <div style={s.optionList}>
        {options.map((opt) => (
          <label key={opt} style={s.optionLabel}>
            <input
              type="checkbox"
              checked={values.includes(opt)}
              onChange={() => onChange(opt)}
              style={s.radioInput}
            />
            <span style={s.optionText}>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function TextInput({
  placeholder,
  value,
  onChange,
}: {
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      type="text"
      placeholder={placeholder ?? "Specify here…"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={s.textInput}
    />
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div style={s.fieldBlock}>
      <FieldLabel>{label}</FieldLabel>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "Your answer…"}
        rows={3}
        style={s.textarea}
      />
    </div>
  );
}

function NumberInput({
  label,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div style={s.fieldBlock}>
      <FieldLabel>
        {label}{" "}
        <span style={s.rangeHint}>
          ({min}–{max})
        </span>
      </FieldLabel>
      <div style={s.ratingPills}>
        {Array.from({ length: max - min + 1 }, (_, i) => i + min).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            style={{
              ...s.ratingPill,
              ...(value === n ? s.ratingPillActive : {}),
              minWidth: max > 5 ? "32px" : "40px",
              fontSize: max > 5 ? "12px" : "14px",
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function Divider() {
  return <div style={s.divider} />;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FeedbackPage() {
  const [form, setForm] = useState<SurveyForm>(initialState);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [filledSections, setFilledSections] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const raw = localStorage.getItem("user");
    const user = raw ? JSON.parse(raw) : {};

    if (!user.email) {
      router.replace("/");
      return;
    }

    const checkSurvey = async () => {
      try {
        const res = await fetch("/api/check-survey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });

        const data = await res.json();

        // ✅ If already submitted → go to quiz
        if (res.ok && data.completed) {
          router.replace("/quiz");
          return;
        }

        // ✅ Otherwise allow survey page
        setCheckingAuth(false);
      } catch (err) {
        console.error(err);
        router.replace("/");
      }
    };

    void checkSurvey();
  }, [router]);

  // rough progress tracking
  useEffect(() => {
    let count = 0;
    if (form.sector || form.role || form.years_experience) count++;
    if (form.relevance_work || form.industry_alignment) count++;
    if (form.nutrigenomic_clarity || form.data_credibility) count++;
    if (form.speaker_expertise || form.engagement) count++;
    if (form.digestion_understanding || form.actionable_insights) count++;
    if (form.adoption_likelihood || form.adoption_factors.length) count++;
    if (form.seminar_organization || form.audio_quality) count++;
    if (form.future_topics.length) count++;
    if (form.overall_rating || form.future_seminars) count++;
    setFilledSections(count);
  }, [form]);

  const update = useCallback(
    <K extends keyof SurveyForm>(key: K, value: SurveyForm[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const toggleArray = useCallback((key: ArrayKeys, value: string) => {
    setForm((prev) => {
      const list = prev[key];
      return {
        ...prev,
        [key]: list.includes(value)
          ? list.filter((v) => v !== value)
          : [...list, value],
      };
    });
  }, []);

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    try {
      const raw = localStorage.getItem("user");
      const user = raw ? (JSON.parse(raw) as { email?: string }) : {};
      const payload: SurveyForm = { ...form, email: user.email ?? "" };

      const res = await fetch("/api/survey-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to submit");

      sessionStorage.setItem("survey_completed", "true");
      router.push("/quiz");
    } catch (err) {
      console.error(err);
      alert("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [form, router]);

  if (checkingAuth) return <Spinner />;

  const progressPct = Math.round((filledSections / SECTIONS.length) * 100);

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.headerInner}>
          <div style={s.logoMark}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d="M5 11h12M11 5l6 6-6 6"
                stroke={BRAND.green}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p style={s.headerTitle}>Technical Seminar Feedback Survey</p>
            <p style={s.headerSub}>Kemin Animal Nutrition and Health Asia</p>
          </div>
        </div>
      </div>

      {/* Topic Banner */}
      <div style={s.topicBanner}>
        <div style={s.topicCard}>
          <div>
            <p style={s.topicLabel}>Seminar Topic</p>
            <p style={s.topicTitle}>From Droplets to DNA</p>
            <p style={s.topicMeta}>
              Speaker: Ms. Zancia Swart
              <br />
              Product Manager, Kemin Animal Nutrition and Health Asia
            </p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div style={s.progressWrap}>
        <div style={s.progressBar}>
          <div style={s.progressFill(progressPct)} />
        </div>
        <p style={s.progressLabel}>
          {filledSections} of {SECTIONS.length} sections started
        </p>
      </div>

      {/* Sections */}
      <div style={s.content}>
        {/* ── Section 1 ── */}
        <SectionCard title="Participant Profile" index={1}>
          <RadioGroup
            label="Sector"
            options={[
              "Feed mill",
              "Integrator",
              "Farm (Poultry/Swine)",
              "Academe/Research",
              "Supplier/Distributor",
            ]}
            value={form.sector}
            onChange={(v) => update("sector", v)}
          />
          <TextInput
            placeholder="Others — please specify"
            value={form.sector_other}
            onChange={(v) => update("sector_other", v)}
          />
          <Divider />
          <RadioGroup
            label="Role"
            options={[
              "Nutritionist",
              "Veterinarian",
              "Production Manager",
              "R&D",
            ]}
            value={form.role}
            onChange={(v) => update("role", v)}
          />
          <TextInput
            placeholder="Others — please specify"
            value={form.role_other}
            onChange={(v) => update("role_other", v)}
          />
          <Divider />
          <RadioGroup
            label="Years of experience"
            options={["<1 year", "1–5 years", "6–10 years", ">10 years"]}
            value={form.years_experience}
            onChange={(v) => update("years_experience", v)}
          />
        </SectionCard>

        {/* ── Section 2 ── */}
        <SectionCard title="Relevance & Value" index={2}>
          <ScaleHint />
          <RatingRow
            label="The seminar topic is relevant to my current work."
            value={form.relevance_work}
            onChange={(v) => update("relevance_work", v)}
          />
          <RatingRow
            label="The discussion on nutrigenomics is applicable to practical feeding programs."
            value={form.nutrigenomics_applicability}
            onChange={(v) => update("nutrigenomics_applicability", v)}
          />
          <RatingRow
            label="The seminar addressed current challenges in feed efficiency and gut health."
            value={form.feed_efficiency_relevance}
            onChange={(v) => update("feed_efficiency_relevance", v)}
          />
          <RatingRow
            label="The content aligns with industry needs (cost optimization, performance, sustainability)."
            value={form.industry_alignment}
            onChange={(v) => update("industry_alignment", v)}
          />
          <Divider />
          <p style={s.remarkLabel}>Open Question</p>
          <TextArea
            label="What industry challenge did this seminar address best?"
            value={form.industry_challenge}
            onChange={(v) => update("industry_challenge", v)}
          />
        </SectionCard>

        {/* ── Section 3 ── */}
        <SectionCard title="Technical & Scientific Quality" index={3}>
          <ScaleHint />
          <RatingRow
            label="The explanation of nutrigenomic mechanisms was clear."
            value={form.nutrigenomic_clarity}
            onChange={(v) => update("nutrigenomic_clarity", v)}
          />
          <RatingRow
            label="The linkage between bioemulsifiers and gene expression was well presented."
            value={form.bioemulsifier_gene_link}
            onChange={(v) => update("bioemulsifier_gene_link", v)}
          />
          <RatingRow
            label="Supporting data (e.g., trial data, performance results) were credible."
            value={form.data_credibility}
            onChange={(v) => update("data_credibility", v)}
          />
          <RatingRow
            label="The level of technical depth was appropriate."
            value={form.technical_depth}
            onChange={(v) => update("technical_depth", v)}
          />
          <RatingRow
            label="The seminar effectively connected molecular insights to animal performance."
            value={form.science_to_performance}
            onChange={(v) => update("science_to_performance", v)}
          />
          <Divider />
          <p style={s.remarkLabel}>Open Question</p>
          <TextArea
            label="Which scientific concept was most valuable or interesting?"
            value={form.valuable_concept}
            onChange={(v) => update("valuable_concept", v)}
          />
        </SectionCard>

        {/* ── Section 4 ── */}
        <SectionCard title="Speaker Evaluation" index={4}>
          <ScaleHint />
          <RatingRow
            label="The speaker demonstrated strong expertise in nutrigenomics and feed science."
            value={form.speaker_expertise}
            onChange={(v) => update("speaker_expertise", v)}
          />
          <RatingRow
            label="Complex biochemical/genetic concepts were explained clearly."
            value={form.clarity_of_explanation}
            onChange={(v) => update("clarity_of_explanation", v)}
          />
          <RatingRow
            label="The speaker used relevant industry examples (e.g., poultry, swine trials)."
            value={form.industry_examples}
            onChange={(v) => update("industry_examples", v)}
          />
          <RatingRow
            label="The speaker was engaging and responsive to questions."
            value={form.engagement}
            onChange={(v) => update("engagement", v)}
          />
          <RatingRow
            label="The speaker translated science into practical feeding strategies."
            value={form.practical_translation}
            onChange={(v) => update("practical_translation", v)}
          />
          <Divider />
          <p style={s.remarkLabel}>Open Question</p>
          <TextArea
            label="What did you appreciate most about the speaker?"
            value={form.speaker_appreciation}
            onChange={(v) => update("speaker_appreciation", v)}
          />
        </SectionCard>

        {/* ── Section 5 ── */}
        <SectionCard title="Practical Application" index={5}>
          <ScaleHint />
          <RatingRow
            label="I understand how bioemulsifiers influence nutrient digestion and absorption."
            value={form.digestion_understanding}
            onChange={(v) => update("digestion_understanding", v)}
          />
          <RatingRow
            label="I understand their potential impact on gene expression and metabolic pathways."
            value={form.gene_expression_understanding}
            onChange={(v) => update("gene_expression_understanding", v)}
          />
          <RatingRow
            label="I can evaluate whether to include bioemulsifiers in feed formulations."
            value={form.formulation_evaluation}
            onChange={(v) => update("formulation_evaluation", v)}
          />
          <RatingRow
            label="The seminar provided actionable insights for feed cost or performance optimization."
            value={form.actionable_insights}
            onChange={(v) => update("actionable_insights", v)}
          />
          <Divider />
          <p style={s.remarkLabel}>Open Question</p>
          <TextArea
            label="What specific change (if any) will you consider in your feed formulation or program after this seminar?"
            value={form.formulation_change}
            onChange={(v) => update("formulation_change", v)}
          />
        </SectionCard>

        {/* ── Section 6 ── */}
        <SectionCard title="Adoption & Industry Impact" index={6}>
          <RadioGroup
            label="How likely are you to evaluate or trial bioemulsifiers after this seminar?"
            options={[
              "Very unlikely",
              "Unlikely",
              "Neutral",
              "Likely",
              "Very likely",
            ]}
            value={form.adoption_likelihood}
            onChange={(v) => update("adoption_likelihood", v)}
          />
          <Divider />
          <CheckboxGroup
            label="What factors will influence your adoption?"
            options={[
              "Cost-benefit",
              "Performance data",
              "Customer demand",
              "Technical support",
              "Others",
            ]}
            values={form.adoption_factors}
            onChange={(v) => toggleArray("adoption_factors", v)}
          />
          <TextInput
            placeholder="Others — please specify"
            value={form.adoption_factors_other}
            onChange={(v) => update("adoption_factors_other", v)}
          />
          <Divider />
          <CheckboxGroup
            label="What concerns do you have regarding bioemulsifier use?"
            options={[
              "Consistency of results",
              "ROI",
              "Compatibility with existing formulations",
              "Lack of field data",
              "Others",
            ]}
            values={form.concerns}
            onChange={(v) => toggleArray("concerns", v)}
          />
          <TextInput
            placeholder="Others — please specify"
            value={form.concerns_other}
            onChange={(v) => update("concerns_other", v)}
          />
        </SectionCard>

        {/* ── Section 7 ── */}
        <SectionCard title="Seminar Delivery & Logistics" index={7}>
          <ScaleHint />
          <RatingRow
            label="Seminar organization and flow were effective."
            value={form.seminar_organization}
            onChange={(v) => update("seminar_organization", v)}
          />
          <RatingRow
            label="Time allocation per topic was appropriate."
            value={form.time_allocation}
            onChange={(v) => update("time_allocation", v)}
          />
          <RatingRow
            label="Visual materials (slides, graphs, omics data) were clear."
            value={form.visual_materials}
            onChange={(v) => update("visual_materials", v)}
          />
          <RatingRow
            label="Audio/venue/platform quality supported learning."
            value={form.audio_quality}
            onChange={(v) => update("audio_quality", v)}
          />
        </SectionCard>

        {/* ── Section 8 ── */}
        <SectionCard title="Future Topics" index={8}>
          <CheckboxGroup
            label="Which topics would you like covered next?"
            options={[
              "Enzyme–emulsifier synergy",
              "Gut health & microbiome",
              "Precision nutrition / AI in feed formulation",
              "Mycotoxin mitigation",
              "Sustainability in feed formulation and feed milling operations",
              "Others",
            ]}
            values={form.future_topics}
            onChange={(v) => toggleArray("future_topics", v)}
          />
          <TextInput
            placeholder="Others — please specify"
            value={form.future_topics_other}
            onChange={(v) => update("future_topics_other", v)}
          />
        </SectionCard>

        {/* ── Section 9 ── */}
        <SectionCard title="Overall Feedback" index={9}>
          <NumberInput
            label="Overall rating of the seminar"
            min={1}
            max={5}
            value={form.overall_rating}
            onChange={(v) => update("overall_rating", v)}
          />
          <NumberInput
            label="Likelihood to recommend this seminar"
            min={0}
            max={10}
            value={form.recommendation_score}
            onChange={(v) => update("recommendation_score", v)}
          />
          <Divider />
          <RadioGroup
            label="Would you attend similar technical seminars in the future?"
            options={["Yes", "No", "Maybe"]}
            value={form.future_seminars}
            onChange={(v) => update("future_seminars", v)}
          />
          <Divider />
          <TextArea
            label="Final comments or suggestions"
            value={form.final_comment}
            onChange={(v) => update("final_comment", v)}
            placeholder="Share any additional thoughts…"
          />
        </SectionCard>

        {/* Submit */}
        <div style={s.submitRow}>
          <button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={loading}
            style={{ ...s.btnSubmit, ...(loading ? s.btnDisabled : {}) }}
          >
            {loading ? "Submitting…" : "Submit Survey →"}
          </button>
        </div>
      </div>
    </div>
  );
}
